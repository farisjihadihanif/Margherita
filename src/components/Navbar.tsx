'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { Locale } from '@/data/story';

interface NavbarProps {
  locale?: Locale;
  onLocaleChange?: (next: Locale) => void;
}

const ROUTES = [
  { href: '/', label: 'Story' },
  { href: '/history', label: 'History' },
  { href: '/recipe', label: 'Recipe' },
];

export function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const pathname = usePathname();

  return (
    <header className="hud-top">
      <Link href="/" className="brand" aria-label="Margherita">
        <img src="/favicon.svg" alt="" className="brand-emblem" width={26} height={26} />
        <span className="brand-title">MARGHERITA</span>
      </Link>

      <nav className="route-nav" aria-label="Primary navigation">
        {ROUTES.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`route-link${pathname === item.href ? ' is-active' : ''}`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="hud-actions">
        {locale && onLocaleChange ? (
          <div className="lang-toggle" role="group" aria-label="Language">
            <button
              type="button"
              className={`lang-btn${locale === 'en' ? ' is-active' : ''}`}
              onClick={() => onLocaleChange('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-btn${locale === 'id' ? ' is-active' : ''}`}
              onClick={() => onLocaleChange('id')}
            >
              ID
            </button>
          </div>
        ) : (
          <Link href="/" className="brand" style={{ padding: '0.45rem 0.9rem', fontSize: '0.72rem' }}>
            <span style={{ fontFamily: 'var(--font-mono)' }}>← STORY</span>
          </Link>
        )}
      </div>
    </header>
  );
}
