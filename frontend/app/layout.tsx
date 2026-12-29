import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'سوگلی | برای زیباییت، وقت بذار', description: 'با سوگلی از متخصص‌های زیبایی نوبت بگیر و نوبت‌های مشتری‌هات رو مدیریت کن.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fa" dir="rtl"><body>{children}</body></html>; }
