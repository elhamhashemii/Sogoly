import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ورود | سوگلی',
  description: 'ورود به حساب کاربری سوگلی',
};

export default function LoginLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
