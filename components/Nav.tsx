'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Phone } from 'lucide-react';
import config from '@/lib/config';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo / name */}
          <Link href="/" className="flex items-center gap-2">
            <span
              className="w-8 h-8 rounded flex items-center justify-center text-white text-sm font-bold"
              style={{ background: 'var(--primary)' }}
            >
              {config.name.charAt(0)}
            </span>
            <span className="font-bold text-gray-900 text-lg leading-tight hidden sm:block">
              {config.name}
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-gray-600 hover:text-gray-900 font-medium text-sm transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <a
            href={`tel:${config.phone.replace(/\s/g, '')}`}
            className="hidden md:flex items-center gap-2 btn-primary text-sm py-2 px-4"
          >
            <Phone size={15} />
            {config.phone}
          </a>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded text-gray-600 hover:text-gray-900"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="block text-gray-700 font-medium py-1"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${config.phone.replace(/\s/g, '')}`}
            className="flex items-center gap-2 btn-primary text-sm mt-2 w-full justify-center"
          >
            <Phone size={15} />
            Call Now — {config.phone}
          </a>
        </div>
      )}
    </header>
  );
}
