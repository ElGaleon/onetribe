'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import OneTribeLogo from "@/app/svg/one-tribe-logo";

const navigationLinks = [
  { href: '/squadre', label: 'Squadre' },
  { href: '/ultimate', label: 'Ultimate' },
  { href: '/scuole', label: 'Scuole' },
  { href: '/news', label: 'News' },
  { href: '/contatti', label: 'Contatti' },
];

export const Navbar01 = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const links = navigationLinks.map((link) => ({ ...link, active: pathname === link.href || pathname.startsWith(link.href + '/') }));

    useEffect(() => {
      const update = () => setIsScrolled(window.scrollY > 12);
      update();
      window.addEventListener('scroll', update, { passive: true });
      return () => window.removeEventListener('scroll', update);
    }, []);

    useEffect(() => {
      setIsMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
      if (!isMenuOpen) return;
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsMenuOpen(false);
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.style.overflow = previous;
        window.removeEventListener('keydown', onKey);
      };
    }, [isMenuOpen]);

    return (
      <header
        ref={ref}
        className={cn('fixed inset-x-0 top-0 z-50', className)}
        {...props}
      >
        {/* Due strati sovrapposti: il gradiente non si può animare, l'opacità sì */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-[#071126]/60 to-transparent" />
        <div
          aria-hidden
          className={cn(
            'absolute inset-0 bg-brand-navy transition-opacity duration-500 ease-out',
            isScrolled || isMenuOpen ? 'opacity-100' : 'opacity-0'
          )}
        />
        <div className="relative mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
          <Link
            href="/"
            aria-label="One Tribe, home"
            className="flex min-h-11 shrink-0 items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80"
          >
            <OneTribeLogo className="h-10 w-auto" />
          </Link>

          <nav aria-label="Principale" className="hidden min-[1060px]:block">
            <ul className="flex items-center gap-6">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={link.active ? 'page' : undefined}
                    className={cn(
                      'group relative block py-2 font-display text-lg italic uppercase tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80',
                      link.active ? 'text-white' : 'text-white/70 hover:text-white'
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className={cn(
                        'absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-red',
                        link.active
                          ? 'animate-[underline-in_0.6s_var(--ease-out)_both]'
                          : 'scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100'
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Chiudi menu' : 'Apri menu'}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80 min-[1060px]:hidden"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-white/10 bg-brand-navy px-4 pb-6 min-[1060px]:hidden md:px-8"
          >
            <nav aria-label="Menu mobile" className="flex-1">
              <ul className="divide-y divide-white/10">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={link.active ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between py-4 font-display text-4xl uppercase italic leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80',
                        link.active ? 'text-brand-blue' : 'text-white hover:text-brand-blue'
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        )}
      </header>
    );
  }
);

Navbar01.displayName = 'Navbar01';
