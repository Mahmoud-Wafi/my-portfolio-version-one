'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/work', label: 'Work' },
  { href: '/services', label: 'Services' },
  { href: '/process', label: 'Process' },
  { href: '/contact', label: 'Contact' },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="topbar">
        <div className="wrap">
          <div>
            <span className="dot" />
            Available for new work
          </div>
          <div>Alexandria, Egypt · UTC+2 · Remote &amp; on-site</div>
        </div>
      </div>

      <header className={`site${stuck ? ' stuck' : ''}`}>
        <div className="wrap">
          <Link href="/" className="wordmark">
            Mahmoud Wafi
            <em>Software Engineer</em>
          </Link>

          <nav className="main" aria-label="Primary">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hdr-actions">
            <a className="btn-ghost" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              CV (PDF)
            </a>
            <Link className="btn-solid" href="/contact">
              Get in touch
            </Link>
            <button
              className="burger"
              aria-expanded={open}
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              <i />
              <i />
              <i />
            </button>
          </div>
        </div>
      </header>

      <div className={`sheet${open ? ' open' : ''}`} aria-hidden={!open}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </Link>
        ))}
        <a className="small" href="/resume.pdf" target="_blank" rel="noopener noreferrer">
          CV (PDF)
        </a>
        <a className="small" href="mailto:mahmoudwafi33@gmail.com">
          mahmoudwafi33@gmail.com
        </a>
      </div>
    </>
  );
}
