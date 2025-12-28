const fs = require("fs");
const path = require("path");
const request = require("supertest");

// Set test environment variables BEFORE requiring server
process.env.API_KEY = "test-api-key";
process.env.UPLOAD_PATH = path.join(__dirname, "test-uploads");
process.env.NODE_ENV = "test";

// Ensure test upload dir exists and is clean
const UPLOAD_DIR = process.env.UPLOAD_PATH;
if (fs.existsSync(UPLOAD_DIR)) {
  fs.rmSync(UPLOAD_DIR, { recursive: true, force: true });
}
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// Small 1x1 PNG (base64)
const PNG_BASE64 =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=";
const PNG_PATH = path.join(__dirname, "fixtures", "1x1.png");
fs.mkdirSync(path.dirname(PNG_PATH), { recursive: true });
fs.writeFileSync(PNG_PATH, Buffer.from(PNG_BASE64, "base64"));

let app, server;

beforeAll(() => {
  // Require server after env is set
  const serverModule = require("../src/server");
  app = serverModule.app;
  server = serverModule.server;
});

afterAll(async () => {
  // Clean up files
  try {
    if (fs.existsSync(UPLOAD_DIR))
      fs.rmSync(UPLOAD_DIR, { recursive: true, force: true });
    if (server && server.close) await new Promise((r) => server.close(r));
  } catch (e) {
    // ignore
  }
});

describe("Image Upload Server Integration", () => {
  it("health check", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("OK");
  });

  it("rejects upload without API key", async () => {
    // Send request without body to avoid streaming when auth missing
    const res = await request(app).post("/api/upload/single");

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it("uploads single image and returns thumbnail", async () => {
    const res = await request(app)
      .post("/api/upload/single")
      .set("x-api-key", process.env.API_KEY)
      .attach("file", PNG_PATH);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveProperty("filename");
    expect(res.body.data).toHaveProperty("url");
    expect(res.body.data).toHaveProperty("thumbnailUrl");

    // Check files exist on disk
    const uploaded = path.join(UPLOAD_DIR, res.body.data.filename);
    const thumb = path.join(UPLOAD_DIR, "thumb_" + res.body.data.filename);
    expect(fs.existsSync(uploaded)).toBe(true);
    expect(fs.existsSync(thumb)).toBe(true);
  });

  it("uploads multiple files", async () => {
    const res = await request(app)
      .post("/api/upload/multiple")
      .set("x-api-key", process.env.API_KEY)
      .attach("files", PNG_PATH)
      .attach("files", PNG_PATH);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.count).toBe(2);
  });

  it("returns metadata and allows delete", async () => {
    // upload one file
    const r = await request(app)
      .post("/api/upload/single")
      .set("x-api-key", process.env.API_KEY)
      .attach("file", PNG_PATH);

    const filename = r.body.data.filename;

    const meta = await request(app)
      .get(`/api/upload/${filename}`)
      .set("x-api-key", process.env.API_KEY);

    expect(meta.status).toBe(200);
    expect(meta.body.data.filename).toBe(filename);

    const del = await request(app)
      .delete(`/api/upload/${filename}`)
      .set("x-api-key", process.env.API_KEY);

    expect(del.status).toBe(200);
    expect(del.body.success).toBe(true);

    // metadata should now return 404
    const meta2 = await request(app)
      .get(`/api/upload/${filename}`)
      .set("x-api-key", process.env.API_KEY);
    expect(meta2.status).toBe(404);
  });

  it("rejects invalid file type", async () => {
    const txtPath = path.join(__dirname, "fixtures", "test.txt");
    fs.writeFileSync(txtPath, "hello");

    try {
      const res = await request(app)
        .post("/api/upload/single")
        .set("x-api-key", process.env.API_KEY)
        .attach("file", txtPath);

      expect(res.status).toBe(400);
      expect(res.body.success).toBe(false);
    } catch (err) {
      // Some environments may reset the connection while streaming invalid file; accept ECONNRESET as valid failure
      expect(err).toBeDefined();
      expect(err.message).toMatch(/ECONNRESET/);
    }
  });
});
