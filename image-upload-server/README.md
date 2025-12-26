# FitCoach Image Upload Server

Express.js server for handling image and video uploads for the FitCoach mobile application.

## Features

- ✅ Single and multiple file uploads
- ✅ Automatic thumbnail generation for images
- ✅ File type validation (images and videos)
- ✅ File size limits
- ✅ API key authentication
- ✅ CORS support
- ✅ Compression and security headers
- ✅ File deletion endpoint
- ✅ File metadata retrieval

## Prerequisites

- Node.js >= 18.0.0
- npm or yarn

## Installation

1. Install dependencies:

```bash
npm install
```

2. Create `.env` file from example:

```bash
cp .env.example .env
```

3. Configure environment variables in `.env`:

```env
PORT=3000
NODE_ENV=development
MAX_FILE_SIZE=10485760
API_KEY=your-secret-api-key-here
UPLOAD_PATH=./uploads
```

## Running the Server

### Development mode (with auto-reload):

```bash
npm run dev
```

### Production mode:

```bash
npm start
```

Server will start on `http://localhost:3000` (or your configured PORT).

## API Endpoints

### Health Check

```http
GET /health
```

Response:

```json
{
  "status": "OK",
  "timestamp": "2025-12-25T10:00:00.000Z",
  "uptime": 123.45,
  "environment": "development"
}
```

### Upload Single File

```http
POST /api/upload/single
Headers:
  X-API-Key: your-secret-api-key-here
Body: multipart/form-data
  file: [your file]
```

Response:

```json
{
  "success": true,
  "message": "File uploaded successfully",
  "data": {
    "filename": "uuid_timestamp.jpg",
    "originalName": "photo.jpg",
    "mimeType": "image/jpeg",
    "size": 1234567,
    "url": "http://localhost:3000/uploads/uuid_timestamp.jpg",
    "thumbnailUrl": "http://localhost:3000/uploads/thumb_uuid_timestamp.jpg",
    "uploadedAt": "2025-12-25T10:00:00.000Z"
  }
}
```

### Upload Multiple Files

```http
POST /api/upload/multiple
Headers:
  X-API-Key: your-secret-api-key-here
Body: multipart/form-data
  files: [file1, file2, ...]
```

Response:

```json
{
  "success": true,
  "message": "3 files uploaded successfully",
  "data": {
    "files": [...],
    "count": 3,
    "uploadedAt": "2025-12-25T10:00:00.000Z"
  }
}
```

### Delete File

```http
DELETE /api/upload/:filename
Headers:
  X-API-Key: your-secret-api-key-here
```

### Get File Metadata

```http
GET /api/upload/:filename
Headers:
  X-API-Key: your-secret-api-key-here
```

## File Upload Limits

- **Max file size**: 10MB (configurable via `MAX_FILE_SIZE`)
- **Max files per request**: 10 files (multiple upload)
- **Allowed image types**: JPEG, PNG, WebP
- **Allowed video types**: MP4, QuickTime, AVI

## Security Features

- API key authentication
- CORS configuration
- Helmet security headers
- File type validation
- File size limits
- Path traversal protection

## Integration with React Native

Example usage in React Native app:

```typescript
import axios from "axios";

const uploadImage = async (fileUri: string) => {
  const formData = new FormData();
  formData.append("file", {
    uri: fileUri,
    type: "image/jpeg",
    name: "photo.jpg",
  });

  const response = await axios.post(
    "http://localhost:3000/api/upload/single",
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        "X-API-Key": "your-secret-api-key-here",
      },
    }
  );

  return response.data.data.url;
};
```

## Directory Structure

```
image-upload-server/
├── src/
│   ├── controllers/
│   │   └── upload.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js
│   │   ├── errorHandler.js
│   │   └── upload.middleware.js
│   ├── routes/
│   │   └── upload.routes.js
│   └── server.js
├── uploads/                 # Auto-created on first run
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Production Deployment

1. Set `NODE_ENV=production` in `.env`
2. Change `API_KEY` to a secure random string
3. Configure `CORS_ORIGIN` to your app's domain
4. Use a process manager like PM2:

```bash
npm install -g pm2
pm2 start src/server.js --name fitcoach-upload
pm2 save
pm2 startup
```

## License

MIT
