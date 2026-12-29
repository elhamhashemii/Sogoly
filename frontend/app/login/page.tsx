'use client';

import { FormEvent, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  EyeIcon,
  EyeSlashIcon,
  LockClosedIcon,
  PhoneIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';
import styles from './login.module.css';

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
}

export default function LoginPage() {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(false);
    const normalizedPhone = normalizeDigits(phone).replace(/[\s-]/g, '');
    if (!/^09\d{9}$/.test(normalizedPhone)) {
      setError('شماره موبایل را به‌صورت ۰۹ و ۱۱ رقم وارد کن.');
      return;
    }
    if (!password.trim()) {
      setError('رمز عبورت را وارد کن.');
      return;
    }
    setError('');
    setSubmitted(true);
  }

  return <div className={styles.page} dir="rtl">
    <header className={styles.header}>
      <Link href="/" className={styles.brand} aria-label="صفحه اصلی سوگلی"><Image src="/logo.png" alt="" width={44} height={44} /><span>سوگلی</span></Link>
      <Link href="/" className={styles.back}>بازگشت به خانه <ArrowRightIcon /></Link>
    </header>

    <main className={styles.layout}>
      <section className={styles.formPanel} aria-labelledby="login-title">
        <div className={styles.formHeading}><span className={styles.eyebrow}><SparklesIcon /> خوش اومدی به سوگلی</span><h1 id="login-title">ورود به حساب کاربری</h1><p>برای ادامه، اطلاعاتت رو وارد کن.</p></div>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label htmlFor="login-phone">شماره موبایل</label>
          <div className={styles.field}><PhoneIcon /><input id="login-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="۰۹۱۲ ۳۴۵ ۶۷۸۹" value={phone} onChange={(event) => { setPhone(event.target.value); setError(''); setSubmitted(false); }} aria-invalid={Boolean(error && error.includes('موبایل'))} aria-describedby={error && error.includes('موبایل') ? 'login-error' : undefined} /></div>

          <label htmlFor="login-password">رمز عبور</label>
          <div className={styles.field}><LockClosedIcon /><input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="رمز عبورت رو وارد کن" value={password} onChange={(event) => { setPassword(event.target.value); setError(''); setSubmitted(false); }} aria-invalid={Boolean(error && error.includes('رمز'))} aria-describedby={error && error.includes('رمز') ? 'login-error' : undefined} /><button type="button" className={styles.eyeButton} onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}>{showPassword ? <EyeSlashIcon /> : <EyeIcon />}</button></div>

          {error && <p id="login-error" className={styles.error} role="alert">{error}</p>}
          <button type="submit" className={styles.submit}>ورود <ArrowLeftIcon /></button>
          {submitted && <p className={styles.status} role="status">فرم آماده است؛ ورود واقعی پس از راه‌اندازی سرویس احراز هویت فعال می‌شود.</p>}
          <p className={styles.availability}>در حال حاضر ورود به حساب کاربری فعال نیست.</p>
        </form>
        <div className={styles.footer}><span>حساب کاربری نداری؟ ثبت‌نام به‌زودی اضافه می‌شود.</span></div>
      </section>

      <aside className={styles.brandPanel} aria-label="درباره سوگلی"><span className={styles.orbit} /><div className={styles.brandImage}><Image src="/logo.png" alt="لوگوی سوگلی" fill sizes="(max-width: 700px) 140px, 250px" priority /></div><div className={styles.brandCopy}><span>وقتِ زیبایی، به وقتِ تو</span><h2>برای زیباییت،<br />وقت بذار.</h2><p>نوبت گرفتن از متخصص‌های زیبایی، ساده و به سلیقهٔ تو.</p></div><span className={styles.sparkleOne}>✳</span><span className={styles.sparkleTwo}>✦</span></aside>
    </main>
  </div>;
}
