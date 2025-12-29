# Cấu trúc & Quy trình ứng dụng FitCoach ✅

## Mục lục

- Giới thiệu
- Tổng quan cấu trúc dự án
- Mô tả chi tiết các module
- Luồng dữ liệu & quy trình chính
- Thiết lập môi trường phát triển
- Xây dựng, kiểm thử và triển khai
- Tệp quan trọng & lưu ý kỹ thuật
- Gợi ý cải tiến

---

## Giới thiệu

Tài liệu này tóm tắt **cấu trúc thư mục**, các **module chính** và **quy trình hoạt động** của ứng dụng FitCoach (mobile + backend + ML). Mục tiêu: giúp đội phát triển và người mới nhanh nắm được kiến trúc, luồng dữ liệu và các bước để chạy/triển khai ứng dụng.

---

## Tổng quan cấu trúc dự án 🔎

Dự án chứa 3 phần chính:

- `fitcoach-mobile` — Ứng dụng React Native (Android/iOS)
- `image-upload-server` — Server xử lý upload ảnh & lưu trữ
- `ml-training` — Thư mục chứa mã huấn luyện mô hình và mô hình đã huấn luyện

Ngoài ra có các tài liệu hỗ trợ như `README.md`, sơ đồ cơ sở dữ liệu (`FIRESTORE_SCHEMA.md`) và các file seed dữ liệu trong `scripts/`.

---

## Mô tả chi tiết các module 🧭

### fitcoach-mobile (React Native)

- Vị trí: `fitcoach-mobile/`
- Ngôn ngữ: **TypeScript / JavaScript**
- Điểm vào: `App.tsx`, `index.js`
- Các thư mục chính:
  - `src/screens/` — màn hình (ví dụ `ProfileScreen.tsx`)
  - `src/components/` — component tái sử dụng
  - `src/services/` — logic gọi API, Firestore, Auth
  - `__tests__/` — bài test đơn vị
- Tính năng chính: đăng ký/đăng nhập, ghi lại bài tập, upload video/ảnh, phân tích form bằng ML, hiển thị gợi ý/feedback.

### image-upload-server

- Vị trí: `image-upload-server/`
- Chức năng: nhận file media từ client, lưu tạm, gọi dịch vụ ML/queue hoặc trả về cho client, cung cấp endpoint cho việc tải file.
- Điểm vào: `src/server.js`
- Kiểm thử: `__tests__/upload.integration.test.js`

### ml-training

- Vị trí: `ml-training/`
- Nội dung: dữ liệu huấn luyện (`data/`), script training (`train_*.py`), model đầu ra (`models/`)
- Mục tiêu: cung cấp mô hình để đánh giá form, phân loại bài tập, hoặc tính BMI

---

## Luồng dữ liệu & quy trình chính 🔁

1. Người dùng mở app (`fitcoach-mobile`) và đăng nhập (Firebase Auth / Firestore)
2. Người dùng bắt đầu một workout hoặc upload video/ảnh để đánh giá form
3. App gửi media tới `image-upload-server` hoặc trực tiếp lưu lên Cloud Storage (tùy cấu hình)
4. Server trả về URL file hoặc đẩy job vào pipeline processing
5. Pipeline gọi mô hình ML (có thể qua service nội bộ hoặc gọi API mô hình) → kết quả phân tích (pose, repetitions, lỗi kỹ thuật)
6. Kết quả được lưu vào Firestore / backend và trả lại client để hiển thị feedback
7. Người dùng xem kết quả, lưu workout hoặc chia sẻ

> Ghi chú: có thể có bước queue (e.g., Pub/Sub / Cloud Tasks) nếu xử lý mô hình không đồng bộ.

---

## Thiết lập môi trường phát triển 🛠️

- Yêu cầu cơ bản:
  - Node.js (x.x.x), npm/yarn
  - Java/Android SDK (cho Android build)
  - Xcode (cho iOS)
  - Python & thư viện (cho phát triển ML nếu cần)
- Các bước nhanh:
  1. Clone repo
  2. `cd fitcoach-mobile` → `npm install` → `npx pod-install` (iOS)
  3. `cd image-upload-server` → `npm install`
  4. Thiết lập Firebase keys / service accounts (ví dụ `fitcoach-*.json`)
  5. Chạy server dev: `node src/server.js` hoặc `npm start`

---

## Xây dựng, kiểm thử và triển khai 🚀

- Kiểm thử:
  - Frontend: `__tests__/` với Jest + React Native Testing Library
  - Backend: integration tests trong `image-upload-server/__tests__`
  - ML: script kiểm tra tập validation trong `ml-training`
- CI/CD (gợi ý):
  - Kiểm tra lint & test trên PR
  - Build artifacts cho Android / iOS
  - Triển khai server (Docker / Heroku / Azure / AWS)
  - Triển khai model (serving với REST endpoint / container)

---

## Tệp quan trọng & lưu ý kỹ thuật 📁

- `fitcoach-mobile/app.json`, `package.json`, `tsconfig.json` — cấu hình app
- `firestore.rules` & `FIRESTORE_SCHEMA.md` — bảo mật & cấu trúc DB
- `fitcoach-*.json` — Firebase service account (lưu ý: không commit vào public repo)
- `scripts/seedFirestore.ts` — seed dữ liệu demo

**Bảo mật:** tránh commit file khóa (service account, API keys). Sử dụng biến môi trường / secret manager.

---

## Gợi ý cải tiến & mở rộng 💡

- Thêm sơ đồ kiến trúc (diagram) trong `design-reference/`
- Tách service ML thành microservice độc lập có API rõ ràng
- Thêm job queue để xử lý media bất đồng bộ và tái thử khi thất bại
- Tự động hoá CI để build release cho Android/iOS và deploy backend

---

## Kết luận

Tài liệu này cung cấp cái nhìn tổng quan đủ để bắt đầu phát triển, debug và mở rộng FitCoach. Nếu bạn muốn, tôi có thể:

- Thêm sơ đồ luồng (SVG/PNG)
- Viết hướng dẫn deploy chi tiết (trên Heroku/Azure/GCP/AWS)
- Mở rộng phần mô tả API/endpoints

---

_File được tạo tự động — cần chỉnh sửa thêm theo yêu cầu cụ thể của team, ví dụ: chi tiết endpoint hoặc sơ đồ._
