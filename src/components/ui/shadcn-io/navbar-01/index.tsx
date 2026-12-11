'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import OneTribeLogo from "@/app/svg/one-tribe-logo";
import { contactLink, isItemActive, navGroups } from '@/components/nav-data';

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80';

export const Navbar01 = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(
  ({ className, ...props }, ref) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [pastHero, setPastHero] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [openGroup, setOpenGroup] = useState<string | null>(null);
    const navRef = useRef<HTMLElement>(null);
    const pathname = usePathname();

    const groups = navGroups.map((group) => {
      const items = group.items.map((item) => ({ ...item, active: isItemActive(pathname, item) }));
      return { ...group, items, active: items.some((item) => item.active) };
    });

    // Tendina desktop: si chiude con Escape, click fuori o cambio pagina
    useEffect(() => {
      setOpenGroup(null);
    }, [pathname]);

    useEffect(() => {
      if (!openGroup) return;
      const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenGroup(null);
      const onClick = (e: MouseEvent) => {
        if (!navRef.current?.contains(e.target as Node)) setOpenGroup(null);
      };
      window.addEventListener('keydown', onKey);
      document.addEventListener('click', onClick);
      return () => {
        window.removeEventListener('keydown', onKey);
        document.removeEventListener('click', onClick);
      };
    }, [openGroup]);

    useEffect(() => {
      const update = () => {
        setIsScrolled(window.scrollY > 12);
        setPastHero(window.scrollY > window.innerHeight - 64);
      };
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      return () => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      };
    }, []);

    // In home il logo è già nell'hero: compare solo dopo
    const hideLogo = pathname === '/' && !pastHero && !isMenuOpen;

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
            tabIndex={hideLogo ? -1 : undefined}
            aria-hidden={hideLogo || undefined}
            className={cn(
              'flex min-h-11 shrink-0 items-center rounded-sm transition-opacity duration-500 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue/80',
              hideLogo && 'pointer-events-none opacity-0'
            )}
          >
            <OneTribeLogo className="h-10 w-auto" />
          </Link>

          <nav ref={navRef} aria-label="Principale" className="hidden min-[1060px]:block">
            <ul className="flex items-center gap-7">
              {groups.map((group) => {
                const open = openGroup === group.label;
                return (
                  <li
                    key={group.label}
                    className="relative"
                    onMouseEnter={() => setOpenGroup(group.label)}
                    onMouseLeave={() => setOpenGroup(null)}
                    onBlur={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) setOpenGroup(null);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={open}
                      aria-haspopup="true"
                      onClick={() => setOpenGroup(group.label)}
                      className={cn(
                        'group relative flex h-16 cursor-pointer items-center gap-1 font-display text-lg italic uppercase tracking-wide transition-colors',
                        focusRing,
                        group.active || open ? 'text-white' : 'text-white/70 hover:text-white'
                      )}
                    >
                      {group.label}
                      <ChevronDown
                        aria-hidden
                        className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')}
                      />
                      <span
                        aria-hidden
                        className={cn(
                          'absolute inset-x-0 bottom-3 h-0.5 origin-left bg-brand-red',
                          group.active
                            ? 'animate-[underline-in_0.6s_var(--ease-out)_both]'
                            : 'scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100'
                        )}
                      />
                    </button>
                    {open && (
                      <ul className="absolute left-0 top-full min-w-64 animate-[rise-in_0.4s_var(--ease-out)_both] rounded-sm border border-white/[0.08] bg-[#11172C] py-2 shadow-2xl shadow-black/40">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              aria-current={item.active ? 'page' : undefined}
                              className={cn(
                                'block border-l-2 px-5 py-2.5 font-display text-xl italic uppercase leading-none tracking-wide transition-colors',
                                focusRing,
                                item.active
                                  ? 'border-brand-red text-white'
                                  : 'border-transparent text-white/70 hover:border-brand-red hover:text-white'
                              )}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href={contactLink.href}
              aria-current={isItemActive(pathname, contactLink) ? 'page' : undefined}
              className={cn(
                'group relative hidden h-16 items-center font-display text-lg italic uppercase tracking-wide transition-colors min-[1060px]:flex',
                focusRing,
                isItemActive(pathname, contactLink) ? 'text-white' : 'text-white/70 hover:text-white'
              )}
            >
              {contactLink.label}
              <span
                aria-hidden
                className={cn(
                  'absolute inset-x-0 bottom-3 h-0.5 origin-left bg-brand-red',
                  isItemActive(pathname, contactLink)
                    ? 'animate-[underline-in_0.6s_var(--ease-out)_both]'
                    : 'scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100'
                )}
              />
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMenuOpen ? 'Chiudi menu' : 'Apri menu'}
              className={cn('-mr-2 flex h-11 w-11 items-center justify-center rounded-sm text-white min-[1060px]:hidden', focusRing)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-t border-white/10 bg-brand-navy px-4 pb-6 min-[1060px]:hidden md:px-8"
          >
            <nav aria-label="Menu mobile" className="flex-1">
              <ul className="divide-y divide-white/10">
                {groups.map((group) => (
                  <li key={group.label}>
                    <details open={group.active} className="group">
                      <summary
                        className={cn(
                          'flex cursor-pointer list-none items-center justify-between py-4 font-display text-4xl uppercase italic leading-none transition-colors [&::-webkit-details-marker]:hidden',
                          focusRing,
                          group.active ? 'text-brand-blue' : 'text-white hover:text-brand-blue'
                        )}
                      >
                        {group.label}
                        <ChevronDown aria-hidden className="h-6 w-6 transition-transform duration-200 group-open:rotate-180" />
                      </summary>
                      <ul className="pb-4 pl-1">
                        {group.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              aria-current={item.active ? 'page' : undefined}
                              className={cn(
                                'flex min-h-11 items-center font-display text-2xl italic uppercase tracking-wide transition-colors',
                                focusRing,
                                item.active ? 'text-brand-blue' : 'text-white/70 hover:text-white'
                              )}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  </li>
                ))}
                <li>
                  <Link
                    href={contactLink.href}
                    aria-current={isItemActive(pathname, contactLink) ? 'page' : undefined}
                    className={cn(
                      'flex items-center py-4 font-display text-4xl uppercase italic leading-none transition-colors',
                      focusRing,
                      isItemActive(pathname, contactLink) ? 'text-brand-blue' : 'text-white hover:text-brand-blue'
                    )}
                  >
                    {contactLink.label}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        )}

      </header>
    );
  }
);

Navbar01.displayName = 'Navbar01';
