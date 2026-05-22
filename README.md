# Quản Lý Nhà Trọ

Ứng dụng quản lý nhà/phòng cho thuê dành cho chủ nhà cá nhân.

## Cấu trúc

```
├── web/   – Giao diện web (Next.js)
└── api/   – Backend API (NestJS + PostgreSQL)
```

## Cài đặt

### Yêu cầu
- Node.js >= 18
- PostgreSQL

### 1. Clone repo

```bash
git clone https://github.com/dathq11/quan-ly-nha-tro-public.git
cd quan-ly-nha-tro-public
```

### 2. Cài backend

```bash
cd api
npm install
cp .env.example .env
# Mở .env và điền thông tin database, tài khoản
npx prisma migrate deploy
npm run start:dev
```

Backend chạy tại `http://localhost:3001`

### 3. Cài frontend

Mở terminal mới:

```bash
cd web
npm install
cp .env.example .env.local
# Mở .env.local, đảm bảo NEXT_PUBLIC_API_URL=http://localhost:3001/api
npm run dev
```

Frontend chạy tại `http://localhost:3000`

### 4. Đăng nhập

Dùng tài khoản đã cấu hình trong `api/.env` (`AUTH_USERNAME` / `AUTH_PASSWORD`).

---

## Ủng hộ tác giả

Nếu project hữu ích, bạn có thể ủng hộ tác giả qua:

**HOANG QUOC DAT**
Ngân hàng BIDV — STK: `8892747579`

<img src="qr-donate.JPG" width="250" alt="QR ủng hộ BIDV" />
