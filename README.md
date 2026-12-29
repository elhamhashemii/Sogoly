# Sogoly

MVP فارسی و راست‌چین برای رزرو خدمات زیبایی.

## اجرا

```bash
pnpm install
pnpm --dir frontend install
pnpm --dir backend install
pnpm dev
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

اگر MySQL پروژه را روی پورت دیگری اجرا می‌کنید، هنگام اجرا `DB_PORT` را تنظیم کنید؛ برای نمونه `DB_PORT=3307 pnpm dev`.

APIهای اولیه: `GET /providers`، `GET /providers/:slug` و `POST /providers`.

تصاویر پروفایلِ نمایشی فرانت با ابزار تصویرسازی تولید شده‌اند و به متخصص واقعی تعلق ندارند. کارت‌های نمونه در رابط کاربری با برچسب «پیش‌نمایش» مشخص‌اند.
