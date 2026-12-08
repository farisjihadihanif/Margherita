import type { Metadata } from 'next';
import { Lora, Playfair_Display, Space_Mono } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['700', '800'],
  style: ['normal', 'italic'],
  variable: '--font-display',
});

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: {
    default: 'Margherita',
    template: '%s | Margherita',
  },
  description:
    'The visual chronicle of Pizza Margherita from ancient wood-fired flatbreads to Naples 1889 and around the world.',
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${lora.variable} ${spaceMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
