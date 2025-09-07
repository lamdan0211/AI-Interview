# AI Interviewer Platform

Một nền tảng phỏng vấn AI hiện đại được xây dựng với React, TypeScript và Material-UI.

## �� Tính năng chính

### Cho Recruiter/Employer:
- **Dashboard tổng quan**: Thống kê và theo dõi tiến độ phỏng vấn
- **Quản lý Interview**: Tạo, chỉnh sửa và quản lý các buổi phỏng vấn
- **Quản lý Candidates**: Theo dõi và đánh giá ứng viên
- **Báo cáo & Phân tích**: Xem kết quả đánh giá chi tiết với AI scoring
- **Quản lý Team**: Mời thành viên và phân quyền
- **Cài đặt**: Tùy chỉnh tổ chức và cấu hình hệ thống

### Cho Interviewee (Ứng viên):
- **Đăng ký phỏng vấn**: Nhập thông tin và bắt đầu phỏng vấn
- **Practice Mode**: Luyện tập trước khi phỏng vấn thật
- **Phòng phỏng vấn AI**: Giao diện video call với AI interviewer
- **Recording & Controls**: Ghi âm, tạm dừng và điều khiển camera/mic
- **Kết quả**: Xem điểm số và feedback sau phỏng vấn

## 🛠️ Công nghệ sử dụng

- **Frontend**: React 18 + TypeScript
- **UI Framework**: Material-UI (MUI) v5
- **State Management**: React Context + useReducer
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form + Yup
- **Data Fetching**: TanStack Query
- **Styling**: Emotion (CSS-in-JS)
- **Icons**: Material Icons + Lucide React

## 📁 Cấu trúc dự án

```
src/
├── components/          # Reusable components
│   └── Layout/         # Layout components
├── pages/              # Page components
├── contexts/           # React Context providers
├── types/              # TypeScript type definitions
├── theme/              # MUI theme configuration
├── hooks/              # Custom React hooks
├── services/           # API services
├── utils/              # Utility functions
└── assets/             # Static assets
```

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống:
- Node.js >= 16.0.0
- npm >= 8.0.0

### Cài đặt:

1. **Clone repository:**
```bash
git clone <repository-url>
cd ai-interviewer-platform
```

2. **Cài đặt dependencies:**
```bash
npm install
```

3. **Chạy ứng dụng:**
```bash
npm start
```

4. **Mở trình duyệt:**
```
http://localhost:3000
```

### Build cho production:

```bash
npm run build
```

## 📱 Cách sử dụng

### 1. Đăng nhập với tài khoản Recruiter:
- Truy cập `/login`
- Đăng ký tài khoản mới hoặc đăng nhập
- Tạo tổ chức và cài đặt ban đầu

### 2. Tạo Interview:
- Vào **Interviews** → **Create Interview**
- Nhập thông tin cơ bản (tên, mô tả, thời gian, ngôn ngữ)
- Thêm câu hỏi phỏng vấn
- Thiết lập tiêu chí đánh giá
- Publish interview

### 3. Mời Candidates:
- Vào **Candidates** → **Invite Candidate**
- Nhập thông tin ứng viên
- Chọn template phỏng vấn
- Gửi lời mời

### 4. Tham gia phỏng vấn (Ứng viên):
- Truy cập link phỏng vấn
- Đăng ký thông tin cá nhân
- Chọn Practice Mode hoặc Real Interview
- Thực hiện phỏng vấn với AI

### 5. Xem kết quả:
- Vào **Reports** để xem báo cáo chi tiết
- Xem điểm số AI và feedback
- Download báo cáo PDF

## 🎨 Giao diện

### Dashboard:
- Thống kê tổng quan
- Danh sách phỏng vấn gần đây
- Phỏng vấn sắp tới

### Interview Management:
- Danh sách tất cả phỏng vấn
- Tạo phỏng vấn mới với wizard
- Chỉnh sửa và quản lý

### Interview Room:
- Giao diện video call
- Recording controls
- Question progress
- Device controls

### Reports & Analytics:
- Báo cáo chi tiết
- AI scoring và feedback
- Evidence và insights
- Export options

## 🔧 Cấu hình

### Theme:
- Tùy chỉnh màu sắc trong `src/theme/index.ts`
- Responsive design cho mobile/desktop

### Environment Variables:
Tạo file `.env` trong thư mục gốc:

```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_WS_URL=ws://localhost:8000/ws
```

## 📋 API Integration

Ứng dụng được thiết kế để tích hợp với backend API:

### Endpoints cần thiết:
- `POST /auth/login` - Đăng nhập
- `POST /auth/register` - Đăng ký
- `GET /interviews` - Lấy danh sách phỏng vấn
- `POST /interviews` - Tạo phỏng vấn mới
- `GET /candidates` - Lấy danh sách ứng viên
- `POST /candidates/invite` - Mời ứng viên
- `GET /reports/:id` - Lấy báo cáo phỏng vấn
- `POST /interviews/:id/start` - Bắt đầu phỏng vấn
- `POST /interviews/:id/submit` - Nộp kết quả phỏng vấn

## 🚀 Deployment

### Build và deploy:

1. **Build ứng dụng:**
```bash
npm run build
```

2. **Deploy lên hosting:**
- Upload thư mục `build/` lên web server
- Cấu hình routing cho SPA
- Thiết lập HTTPS

### Docker (Optional):

```dockerfile
FROM node:16-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên hệ

- Email: support@ai-interviewer.com
- Website: https://ai-interviewer.com
- Documentation: https://docs.ai-interviewer.com

## 🙏 Acknowledgments

- Material-UI team for the excellent component library
- React team for the amazing framework
- TypeScript team for the type safety
- All contributors and users
