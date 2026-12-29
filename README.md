# Sogoly

MVP فارسی و راست‌چین برای رزرو خدمات زیبایی.

## اجرا

```bash
npm install
npm --prefix frontend install
npm --prefix backend install
npm run dev
```

فرانت‌اند روی `http://localhost:3000` و API روی `http://localhost:3001` اجرا می‌شود.

برای backend یک دیتابیس MySQL با نام `sogoly` بسازید یا متغیرهای محیطی نمونه را تنظیم کنید:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=sogoly
```

APIهای اولیه: `GET /providers`، `GET /providers/:slug` و `POST /providers`.
