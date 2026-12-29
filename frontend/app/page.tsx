'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeftIcon, ArrowRightIcon, CalendarDaysIcon, CheckIcon, ClockIcon,
  HeartIcon, HomeIcon, MagnifyingGlassIcon, MapPinIcon, PaintBrushIcon,
  SparklesIcon, UserCircleIcon, UsersIcon, XMarkIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

type View = 'home' | 'explore' | 'bookings' | 'saved' | 'for-pros';
type Service = { id: number; name: string; duration: number };
type Provider = { id: number; name: string; category: string; area: string; slug: string; services?: Service[]; preview?: boolean; photo?: string };

const navigation = [
  { id: 'home', title: 'خانه', icon: HomeIcon },
  { id: 'explore', title: 'جستجو', icon: MagnifyingGlassIcon },
  { id: 'bookings', title: 'نوبت‌ها', icon: CalendarDaysIcon },
  { id: 'saved', title: 'علاقه‌مندی‌ها', icon: HeartIcon },
  { id: 'for-pros', title: 'متخصص‌ها', icon: UserCircleIcon },
] as const;
const categories = [
  { title: 'ناخن', icon: PaintBrushIcon },
  { title: 'مژه', icon: SparklesIcon },
  { title: 'مو', icon: UserCircleIcon },
  { title: 'پوست', icon: HeartIcon },
  { title: 'میکاپ', icon: SparklesIcon },
] as const;
const previewProviders: Provider[] = [
  { id: -1, name: 'نگار محمدی', category: 'ناخن‌کار', area: 'تهران، سعادت‌آباد', slug: 'preview-negar', preview: true, photo: '/preview-nail-artist.jpg', services: [{ id: 1, name: 'طراحی ناخن', duration: 90 }, { id: 2, name: 'ترمیم ناخن', duration: 75 }] },
  { id: -2, name: 'الهام رحیمی', category: 'مژه‌کار', area: 'تهران، ظفر', slug: 'preview-elham', preview: true, photo: '/preview-lash-artist.jpg', services: [{ id: 3, name: 'اکستنشن مژه', duration: 120 }] },
  { id: -3, name: 'سارا یوسفی', category: 'میکاپ آرتیست', area: 'تهران، پاسداران', slug: 'preview-sara', preview: true, photo: '/preview-makeup-artist.jpg', services: [{ id: 4, name: 'میکاپ', duration: 90 }] },
];
const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export default function Home() {
  const [view, setView] = useState<View>('home');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('همه');
  const [providers, setProviders] = useState<Provider[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiUnavailable, setApiUnavailable] = useState(false);
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem('sogoly-saved-providers');
    if (stored) {
      try {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) setSavedIds(parsed.filter((id): id is number => typeof id === 'number'));
      } catch { /* Invalid local data is ignored. */ }
    }
    const controller = new AbortController();
    fetch(`${apiUrl}/providers`, { signal: controller.signal })
      .then((response) => response.ok ? response.json() as Promise<Provider[]> : Promise.reject())
      .then((items) => setProviders(Array.isArray(items) ? items : []))
      .catch((error: unknown) => { if (!(error instanceof DOMException && error.name === 'AbortError')) setApiUnavailable(true); })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, []);

  const isPreview = !loading && providers.length === 0;
  const allProviders = isPreview ? previewProviders : providers;
  const visibleProviders = useMemo(() => allProviders.filter((provider) => {
    const text = `${provider.name} ${provider.category} ${provider.area} ${provider.services?.map((service) => service.name).join(' ') ?? ''}`;
    return text.includes(query.trim()) && (category === 'همه' || text.includes(category)) && (view !== 'saved' || savedIds.includes(provider.id));
  }), [allProviders, query, category, view, savedIds]);

  function navigate(nextView: View) {
    setView(nextView);
    if (nextView !== 'explore') { setQuery(''); setCategory('همه'); }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function toggleSaved(id: number) {
    setSavedIds((current) => {
      const next = current.includes(id) ? current.filter((value) => value !== id) : [...current, id];
      window.localStorage.setItem('sogoly-saved-providers', JSON.stringify(next));
      return next;
    });
  }
  function providerCards(items: Provider[]) {
    return <div className="provider-grid">{items.map((provider, index) => <article className="provider-card glass-card" key={provider.id}>
      <button className="save-button" aria-label={savedIds.includes(provider.id) ? `حذف ${provider.name} از علاقه‌مندی‌ها` : `ذخیره ${provider.name}`} onClick={() => toggleSaved(provider.id)}>{savedIds.includes(provider.id) ? <HeartSolidIcon /> : <HeartIcon />}</button>
      <button className="provider-open" onClick={() => setSelectedProvider(provider)} aria-label={`دیدن پروفایل ${provider.name}`}>
        <span className={`provider-avatar avatar-${index % 3}`}>{provider.photo ? <Image src={provider.photo} alt="تصویر نمایشی پروفایل" fill sizes="120px" /> : <span>{provider.name.trim().charAt(0) || 'س'}</span>}</span>
        <strong>{provider.name}</strong><span className="provider-role">{provider.category || 'متخصص زیبایی'}</span>
        <span className="provider-place"><MapPinIcon /> {provider.area || 'محدوده ثبت نشده'}</span>
        {provider.preview && <span className="preview-label">پیش‌نمایش پروفایل</span>}
      </button>
    </article>)}</div>;
  }
  const emptyState = (title: string, detail: string, icon: typeof HeartIcon) => {
    const Icon = icon;
    return <div className="empty-panel glass-card"><span className="empty-icon"><Icon /></span><h2>{title}</h2><p>{detail}</p><button className="primary-action" onClick={() => navigate('explore')}>کشف متخصص‌ها <ArrowLeftIcon /></button></div>;
  };

  return <div className="app-shell" dir="rtl">
    <header className="app-header"><div className="header-inner">
      <button className="brand" onClick={() => navigate('home')} aria-label="صفحه اصلی سوگلی"><Image src="/logo.png" alt="" width={48} height={48} /><span>سوگلی</span></button>
      <nav className="desktop-nav" aria-label="ناوبری اصلی">{navigation.map((item) => <button key={item.id} className={view === item.id ? 'desktop-nav-item active' : 'desktop-nav-item'} onClick={() => navigate(item.id)}>{item.title}</button>)}</nav>
      <div className="header-actions"><Link className="header-login" href="/login" aria-label="ورود به حساب کاربری"><UserCircleIcon /><span>ورود</span></Link><button className="header-pro" onClick={() => navigate('for-pros')}>برای متخصص‌ها <ArrowLeftIcon /></button></div>
    </div></header>

    <main className="content-wrap">
      {view === 'home' && <>
        <section className="hero-app"><div className="hero-text"><span className="eyebrow"><span className="eyebrow-dot" /> وقتِ زیبایی، به وقتِ تو</span><h1>برای زیباییت،<br /><em>وقت بذار.</em></h1><p>با سوگلی برای خدمات زیبایی نوبت بگیر؛ و اگر متخصصی، نوبت‌های مشتری‌هات رو مرتب مدیریت کن.</p><button className="primary-action" onClick={() => navigate('explore')}>متخصص خودتو پیدا کن <ArrowLeftIcon /></button></div><div className="hero-art" aria-hidden="true"><div className="hero-glow" /><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-logo"><Image src="/logo.png" alt="" fill sizes="(max-width: 700px) 210px, 360px" priority /></div><span className="hero-sparkle sparkle-one">✳</span><span className="hero-sparkle sparkle-two">✦</span></div></section>
        <button className="home-search glass-card" onClick={() => navigate('explore')}><MagnifyingGlassIcon /><span>چه خدمتی می‌خوای؟</span><span className="search-hint">جستجو</span></button>
        <div className="section-heading"><div><span className="eyebrow">از همین‌جا شروع کن</span><h2>دنبال چی می‌گردی؟</h2></div><button className="text-action" onClick={() => navigate('explore')}>همه خدمات <ArrowLeftIcon /></button></div>
        <div className="category-grid">{categories.map((item) => { const Icon = item.icon; return <button className="category-tile" key={item.title} onClick={() => { navigate('explore'); setCategory(item.title); }}><span className="category-icon"><Icon /></span><span>{item.title}</span></button>; })}</div>
        <div className="section-heading specialists-heading"><div><span className="eyebrow">آدم‌های سوگلی</span><h2>متخصص‌های پیشنهادی</h2></div><button className="text-action" onClick={() => navigate('explore')}>مشاهده همه <ArrowLeftIcon /></button></div>
        {isPreview && <div className="preview-note"><SparklesIcon /> نمونهٔ ظاهر پروفایل‌ها؛ هنوز متخصص واقعی ثبت نشده است.</div>}
        {loading ? <div className="loading-panel">در حال دریافت متخصص‌ها…</div> : providerCards(allProviders.slice(0, 3))}
        <section className="how-panel glass-card"><div className="section-heading"><div><span className="eyebrow">ساده و سریع</span><h2>چطور کار می‌کنه؟</h2></div><span className="how-mark">۰۱ — ۰۳</span></div><div className="how-grid"><div><span><MagnifyingGlassIcon /></span><strong>متخصص رو پیدا کن</strong><p>خدمت مورد نظرت رو جستجو کن.</p></div><div><span><CalendarDaysIcon /></span><strong>زمانت رو انتخاب کن</strong><p>نوبت دلخواهت رو بردار.</p></div><div><span><HeartIcon /></span><strong>به خودت برس</strong><p>برای زیباییت وقت بذار.</p></div></div></section>
        <section className="pro-banner"><div><span className="eyebrow">برای متخصص‌های مستقل</span><h2>هنرت با تو،<br />نظم نوبت‌ها با سوگلی.</h2><p>یک جای شخصی برای معرفی خدمات و مدیریت مشتری‌ها.</p><button className="outline-action" onClick={() => navigate('for-pros')}>سوگلی برای متخصص‌ها <ArrowLeftIcon /></button></div><div className="banner-visual" aria-hidden="true"><CalendarDaysIcon /><span>وقتِ بیشتر برای هنر تو</span></div></section>
      </>}

      {view === 'explore' && <><div className="page-intro"><span className="eyebrow">کشف زیبایی</span><h1>متخصصِ خودتو پیدا کن.</h1><p>از ناخن‌کار و مژه‌کار تا میکاپ‌آرتیست، آدم مناسب خودت رو پیدا کن.</p></div><label className="search-box glass-card"><MagnifyingGlassIcon /><span className="sr-only">جستجوی متخصص یا خدمت</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="اسم متخصص یا خدمت رو جستجو کن" /></label><div className="filter-row" role="group" aria-label="فیلتر تخصص">{['همه', ...categories.map((item) => item.title)].map((item) => <button key={item} className={category === item ? 'filter-chip selected' : 'filter-chip'} onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div><div className="results-heading"><h2>متخصص‌ها</h2><span>{visibleProviders.length.toLocaleString('fa-IR')} نتیجه</span></div>{isPreview && <div className="preview-note"><SparklesIcon /> این کارت‌ها فقط پیش‌نمایش طراحی‌اند؛ {apiUnavailable ? 'ارتباط با سرور برقرار نیست.' : 'فهرست واقعی هنوز خالی است.'}</div>}{loading ? <div className="loading-panel">در حال دریافت متخصص‌ها…</div> : visibleProviders.length ? providerCards(visibleProviders) : emptyState('نتیجه‌ای پیدا نشد', 'یک عبارت یا دستهٔ دیگه رو امتحان کن.', MagnifyingGlassIcon)}</>}

      {view === 'bookings' && <><div className="page-intro"><span className="eyebrow">برنامهٔ تو</span><h1>نوبت‌های من</h1><p>قرارهای زیبایی‌ات، مرتب و همیشه دمِ دست.</p></div>{emptyState('هنوز نوبتی نداری', 'بعد از فعال شدن رزرو، نوبت‌های آینده‌ات اینجا دیده می‌شن.', CalendarDaysIcon)}</>}

      {view === 'saved' && <><div className="page-intro"><span className="eyebrow">انتخاب‌های تو</span><h1>علاقه‌مندی‌ها</h1><p>متخصص‌هایی که می‌خوای دوباره سراغشون بری.</p></div>{visibleProviders.length ? <>{isPreview && <div className="preview-note"><SparklesIcon /> پروفایل‌های نمونه، رزرو واقعی ندارند.</div>}{providerCards(visibleProviders)}</> : emptyState('هنوز کسی رو ذخیره نکردی', 'قلب کنار پروفایل‌ها رو بزن تا اینجا پیداشون کنی.', HeartIcon)}</>}

      {view === 'for-pros' && <><div className="page-intro pro-intro"><div><span className="eyebrow">سوگلی برای متخصص‌ها</span><h1>هنرت دیده بشه؛<br /><em>وقتت دست خودت باشه.</em></h1><p>برای ناخن‌کارها، مژه‌کارها و همهٔ متخصص‌های مستقل زیبایی.</p></div><div className="pro-intro-logo"><Image src="/logo.png" alt="" fill sizes="150px" /></div></div><div className="preview-note"><SparklesIcon /> پیش‌نمایش پنل متخصص؛ داده‌ها نمایشی هستند و هنوز به حساب کاربری متصل نیستند.</div><div className="dashboard-grid"><div className="dash-stat glass-card"><ClockIcon /><span>نوبت‌های امروز</span><strong>—</strong><small>بعد از راه‌اندازی</small></div><div className="dash-stat glass-card"><CalendarDaysIcon /><span>نوبت‌های این ماه</span><strong>—</strong><small>بعد از راه‌اندازی</small></div><div className="dash-stat glass-card"><UsersIcon /><span>مشتری‌ها</span><strong>—</strong><small>بعد از راه‌اندازی</small></div></div><section className="pro-feature glass-card"><div><span className="eyebrow">همه‌چیز در یک جا</span><h2>برنامه‌ات مرتب،<br />ذهنت آسوده.</h2><p>صفحهٔ شخصی خودت رو داشته باش، خدمت‌هات رو معرفی کن و نوبت‌های مشتری‌هات رو یک‌جا ببین.</p><div className="pro-points"><span><CheckIcon /> صفحهٔ شخصی</span><span><CheckIcon /> خدمات تو</span><span><CheckIcon /> مدیریت زمان</span></div></div><div className="pro-calendar"><div className="calendar-top"><CalendarDaysIcon /> برنامهٔ هفتگی <span>نمونه</span></div><div className="calendar-days">{['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map((day, i) => <span className={i === 0 ? 'current' : ''} key={i}>{day}<b>{(10 + i).toLocaleString('fa-IR')}</b></span>)}</div><div className="calendar-sample"><span>۱۰:۰۰</span><strong>زمان‌های آزاد و نوبت‌ها اینجا دیده می‌شوند</strong></div></div></section></>}
    </main>

    <nav className="mobile-nav" aria-label="ناوبری موبایل">{navigation.map((item) => { const Icon = item.icon; return <button key={item.id} className={view === item.id ? 'mobile-nav-item active' : 'mobile-nav-item'} onClick={() => navigate(item.id)} aria-current={view === item.id ? 'page' : undefined}><Icon /><span>{item.title}</span></button>; })}</nav>
    {selectedProvider && <div className="modal-backdrop" onClick={() => setSelectedProvider(null)}><section className="profile-modal glass-card" role="dialog" aria-modal="true" aria-label={`پروفایل ${selectedProvider.name}`} onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setSelectedProvider(null)} aria-label="بستن"><XMarkIcon /></button><div className="modal-brand"><Image src="/logo.png" alt="" width={52} height={52} /></div><div className="modal-avatar">{selectedProvider.photo ? <Image src={selectedProvider.photo} alt="تصویر نمایشی پروفایل" fill sizes="100px" /> : selectedProvider.name.trim().charAt(0)}</div><span className="provider-role">{selectedProvider.category || 'متخصص زیبایی'}</span><h2>{selectedProvider.name}</h2><p className="modal-area"><MapPinIcon /> {selectedProvider.area || 'محدوده ثبت نشده'}</p><div className="modal-services"><h3>خدمات</h3>{selectedProvider.services?.length ? selectedProvider.services.map((service) => <div key={service.id}><span>{service.name}</span><span>{service.duration.toLocaleString('fa-IR')} دقیقه</span></div>) : <p>هنوز خدمتی برای این متخصص ثبت نشده است.</p>}</div><div className="modal-notice">{selectedProvider.preview ? 'این پروفایل فقط برای نمایش طراحی است و رزرو واقعی ندارد.' : 'امکان رزرو آنلاین به‌زودی اضافه می‌شود.'}</div><button className="outline-action" onClick={() => setSelectedProvider(null)}>بازگشت <ArrowRightIcon /></button></section></div>}
  </div>;
}
