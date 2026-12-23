import { Newsreader, Inter } from 'next/font/google';
import './globals.css';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ScrollProgress from '@/components/ScrollProgress';

const serif = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-newsreader',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata = {
  title: 'Mahmoud Wafi — Backend systems and websites, built to last',
  description:
    'Python, Django and FastAPI engineer in Alexandria, Egypt. Data models, APIs, dashboards and the sites in front of them, built and handed over documented.',
  openGraph: {
    title: 'Mahmoud Wafi — Backend systems and websites, built to last',
    description:
      'Python, Django and FastAPI engineer in Alexandria, Egypt. Data models, APIs, dashboards and the sites in front of them.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${serif.variable} ${inter.variable}`}>
      <head>
        <noscript>
          <style>{`.rv,.rise{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <ScrollProgress />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
