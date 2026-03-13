'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/lib/site';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label="NRTS Home">
          <div className="brand-mark">N</div>
          <div>
            <div className="brand-name">National Radio Technical Support</div>
            <div className="brand-tagline">24/7 Support for Radio Stations and Broadcast Engineers</div>
          </div>
        </Link>

        <nav className="nav" aria-label="Primary">
          {siteConfig.navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href} className={isActive ? 'nav-link active' : 'nav-link'}>
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
