import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'سوگلی | رزرو خدمات زیبایی', description: 'رزرو ساده و دلنشین خدمات زیبایی' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="fa" dir="rtl"><body>{children}</body></html>; }
