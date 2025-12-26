# 🏋️ FitCoach - AI-Powered Fitness Tracker

Ứng dụng theo dõi và phân tích tập luyện thông minh với AI, sử dụng TensorFlow & PoseNet để phân tích tư thế tập luyện real-time.

## 📱 Tính năng chính

### ✅ Phase 1 - Foundation (HOÀN THÀNH)

- [x] React Native project structure
- [x] Theme system (Dark/Light mode) - Tiếng Việt
- [x] Bottom Tab Navigation (4 màn hình)
- [x] Reusable UI Components
- [x] Node.js server skeleton

### 🔄 Phase 2 - Authentication (Sắp tới)

- [ ] Firebase Authentication
- [ ] Login/Register screens
- [ ] Profile management
- [ ] Session persistence

### 📊 Phase 3 - Core Features (Kế hoạch)

- [ ] Home Dashboard với real-time stats
- [ ] Community feed
- [ ] Food tracking & nutrition
- [ ] Progress tracking

### 🤖 Phase 4 - AI Workout Analysis (Kế hoạch)

- [ ] TensorFlow + PoseNet integration
- [ ] Real-time pose detection
- [ ] Exercise form analysis (Push-up, Squat, Plank, Jumping Jack)
- [ ] Rep counting & form scoring
- [ ] Post-workout analytics

### 💬 Phase 5 - AI Chat (Kế hoạch)

- [ ] FitBot với Gemini API
- [ ] Workout advice
- [ ] Nutrition tips

## 🏗️ Cấu trúc Project

```
FitCoach/
├── fitcoach-mobile/          # React Native App
│   ├── android/              # Android native code
│   ├── ios/                  # iOS native code
│   ├── src/
│   │   ├── screens/          # Màn hình (Home, Community, Food, Profile)
│   │   ├── components/       # UI components (Button, Card, StatCard, etc.)
│   │   ├── navigation/       # Bottom Tab Navigator
│   │   ├── contexts/         # ThemeContext (Dark/Light)
│   │   ├── constants/        # Colors, Typography, Spacing
│   │   ├── types/            # TypeScript types
│   │   └── services/         # API services (Phase 2+)
│   └── App.tsx               # Main app entry
│
├── fitcoach-server/          # Node.js Backend
│   ├── src/
│   │   ├── routes/           # API routes
│   │   ├── services/         # Business logic (PoseNet, AI)
│   │   └── middleware/       # Auth, upload, etc.
│   ├── uploads/              # Media storage
│   └── server.js             # Server entry
│
├── design-reference/         # UI từ Figma (React web)
│   ├── community/
│   ├── food/
│   └── homescreen/
│
└── requirements.md           # Tài liệu yêu cầu đầy đủ
```

## 🚀 Cài đặt & Chạy

### Mobile App (React Native)

```bash
cd fitcoach-mobile

# Cài dependencies
npm install

# iOS
npx pod-install  # Chỉ cần lần đầu
npm run ios

# Android
npm run android

# Start Metro Bundler
npm start
```

### Backend Server (Node.js)

```bash
cd fitcoach-server

# Cài dependencies
npm install

# Chạy development mode
npm run dev

# Hoặc production
npm start
```

Server sẽ chạy tại: `http://localhost:3000`

## 🛠️ Tech Stack

### Mobile App

- **React Native** 0.83.1 - Cross-platform mobile framework
- **React Navigation** - Routing & navigation
- **TypeScript** - Type safety
- **AsyncStorage** - Local data persistence
- **React Native SVG** - Vector graphics

### Backend

- **Node.js** + **Express** - REST API server
- **TensorFlow.js** + **PoseNet** - AI pose detection (Phase 4)
- **Firebase Admin** - Auth & Database (Phase 2)
- **Multer** - File upload handling

### Services

- **Firebase** - Authentication, Firestore, Storage
- **Google Gemini API** - AI chatbot (Phase 5)

## 🎨 Design System

### Màu sắc

- **Primary**: #C7F000 (Yellow/Lime)
- **Background Dark**: #070000 (Black)
- **Surface Dark**: #252525 (Dark Gray)
- **Text**: #FFFFFF (White)

### Font chữ

- **Inter** - Regular, Medium, SemiBold, Light, Bold

## 📝 TODO Phase 1 (HOÀN THÀNH)

- [x] Tổ chức lại cấu trúc folders
- [x] Tạo src/ structure cho mobile app
- [x] Setup Node.js server skeleton
- [x] Cài đặt dependencies Phase 1
- [x] Tạo Theme System (Dark/Light)
- [x] Setup Navigation (Bottom Tabs)
- [x] Tạo Reusable Components (Button, Card, StatCard, Header, ProgressCircle)
- [x] Tạo 4 màn hình placeholder (Home, Community, Food, Profile)

## 🎯 Bước tiếp theo - Phase 2

1. Tạo Firebase project
2. Setup Firebase Authentication
3. Tạo Login/Register screens
4. Implement Auth service
5. User Context & session management

## 📄 License

MIT

## 👨‍💻 Author

FitCoach Development Team
