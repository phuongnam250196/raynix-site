# Raynix — Dental X-Ray Imaging Workstation Website

Website giới thiệu sản phẩm và tiếp nhận yêu cầu tư vấn cho **Raynix** (hỗ trợ đa ngôn ngữ **Tiếng Việt / English / 中文**, giao diện **Radiology Dark Mode** đồng bộ với ứng dụng desktop, tích hợp thông báo **Email SMTP + Telegram Bot**).

## 1. Chạy dự án ở máy local

```bash
npm install
cp .env.example .env.local   # hoặc Copy-Item .env.example .env.local trên PowerShell
npm run dev
```

Mở trình duyệt tại:
- `http://localhost:3000/vi` (Tiếng Việt)
- `http://localhost:3000/en` (English)
- `http://localhost:3000/zh` (中文)

> Khi chưa cấu hình `SMTP_*` và `TELEGRAM_*` trong `.env.local`, API `/api/consultation` vẫn chạy ở **Preview Mode** (validate đầy đủ, ghi log ra console server và trả mã tiếp nhận `RNX-...`) để bạn kiểm thử giao diện dễ dàng.

---

## 2. Cấu hình thông báo Email (SMTP) & Telegram Bot

### A. Cấu hình SMTP (Gmail hoặc Email tên miền riêng)
1. Nếu dùng Gmail: bật xác thực 2 bước (2FA) trên tài khoản Google → tạo **App Password (16 ký tự)**.
2. Điền vào `.env.local`:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_SECURE=false
   SMTP_USER=your-sender@gmail.com
   SMTP_PASS=xxxx-xxxx-xxxx-xxxx
   SMTP_FROM="Raynix Dental Imaging <your-sender@gmail.com>"
   CONSULTATION_TO_EMAIL=sales-or-admin@yourclinic.vn
   SMTP_SEND_CUSTOMER_AUTOREPLY=true
   ```
   - `CONSULTATION_TO_EMAIL`: địa chỉ email nhận thông báo khi có khách gửi form.
   - `SMTP_SEND_CUSTOMER_AUTOREPLY=true`: tự động gửi email xác nhận lại cho khách hàng theo đúng ngôn ngữ (`VI` / `EN` / `ZH`) họ vừa chọn.

### B. Cấu hình Telegram Bot
1. Nhắn cho `@BotFather` trên Telegram → `/newbot` → lấy `TELEGRAM_BOT_TOKEN`.
2. Thêm bot vào nhóm nhận lead (hoặc nhắn `/start` trực tiếp với bot) rồi lấy `TELEGRAM_CHAT_ID` (ví dụ qua `https://api.telegram.org/bot<TOKEN>/getUpdates`).
3. Điền vào `.env.local`:
   ```env
   TELEGRAM_BOT_TOKEN=123456789:ABCdef...
   TELEGRAM_CHAT_ID=-1001234567890
   ```

### C. Cập nhật thông tin liên hệ hiển thị trên web
Sửa trong `.env.local`:
```env
NEXT_PUBLIC_SITE_URL=https://raynix.vn
NEXT_PUBLIC_HOTLINE=+84 28 3890 4218
NEXT_PUBLIC_ZALO_URL=https://zalo.me/0901234567
NEXT_PUBLIC_CONTACT_EMAIL=contact@raynix.vn
```

---

## 3. Thay ảnh X-quang mẫu thực tế

Trong mục **Phòng thí nghiệm xử lý ảnh 16-bit (`src/components/ImagingLabSection.tsx`)**, bạn có thể đặt ảnh phim X-quang đã xóa thông tin bệnh nhân vào `public/samples/` rồi cập nhật hằng số `SAMPLE_RADIOGRAPH_ASSETS`:

```ts
const SAMPLE_RADIOGRAPH_ASSETS = {
  rawImage: "/samples/molar-raw.png",
  enhancedImages: {
    standard: "/samples/molar-standard.png",
    endo: "/samples/molar-endo.png",
    perio: "/samples/molar-perio.png",
    caries: "/samples/molar-caries.png",
  },
};
```

---

## 4. Kiểm tra & Deploy

```bash
npm run lint
npm run build
npm run start
```

- **Deploy Vercel:** đẩy repo lên GitHub → Import vào Vercel → thêm các biến môi trường trong `.env.example` vào Project Settings → Deploy.
- **Deploy VPS (Node.js):** chạy `npm run build` và giữ process chạy bằng PM2/Systemd (`npm run start`), reverse-proxy qua Nginx/Caddy với HTTPS.
