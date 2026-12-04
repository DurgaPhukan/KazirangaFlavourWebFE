import { useEffect } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { usePageTitle } from '@/hooks/usePageTitle';
import Header from './Header';
import Footer from './Footer';

const TITLES: [RegExp, string][] = [
  [/^\/products$/, 'Shop'], [/^\/cart/, 'Your cart'], [/^\/checkout/, 'Checkout'], [/^\/orders$/, 'My orders'],
  [/^\/orders\//, 'Order details'], [/^\/order-success/, 'Order placed'], [/^\/wishlist/, 'Wishlist'], [/^\/profile/, 'My account'],
  [/^\/about/, 'Our story'], [/^\/contact/, 'Contact us'],
];

export default function Layout() {
  const { pathname } = useLocation();
  const t = TITLES.find(([re]) => re.test(pathname))?.[1];
  usePageTitle(t);
  useEffect(() => { if (pathname === '/') document.title = 'Kaziranga Flavours — Authentic Assamese Tea, Spices & Pantry'; }, [pathname]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1"><Outlet /></main>
      <Footer />
      <ScrollRestoration />
    </div>
  );
}
