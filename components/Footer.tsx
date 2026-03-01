import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import config from '@/lib/config';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span
                className="w-8 h-8 rounded flex items-center justify-center text-white text-sm font-bold"
                style={{ background: 'var(--primary)' }}
              >
                {config.name.charAt(0)}
              </span>
              <span className="font-bold text-white text-lg">{config.name}</span>
            </div>
            <p className="text-sm leading-relaxed">{config.tagline}</p>
            {config.licenseNumber && (
              <p className="mt-3 text-xs text-gray-500">Lic. {config.licenseNumber}</p>
            )}
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${config.phone.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Phone size={15} className="shrink-0" style={{ color: 'var(--primary)' }} />
                  {config.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${config.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                  <Mail size={15} className="shrink-0" style={{ color: 'var(--primary)' }} />
                  {config.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={15} className="shrink-0 mt-0.5" style={{ color: 'var(--primary)' }} />
                <span>{config.address}, {config.suburb} {config.state} {config.postcode}</span>
              </li>
            </ul>
          </div>

          {/* Hours + Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li className="flex items-center gap-2">
                <Clock size={15} style={{ color: 'var(--primary)' }} />
                Mon–Fri: {config.hours.weekdays}
              </li>
              <li className="pl-[23px]">Saturday: {config.hours.saturday}</li>
              <li className="pl-[23px]">Sunday: {config.hours.sunday}</li>
            </ul>
            <nav className="flex flex-wrap gap-3 text-sm">
              {[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']].map(([href, label]) => (
                <Link key={href} href={href} className="hover:text-white transition-colors">{label}</Link>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-500">
          <p>© {year} {config.name}. All rights reserved.</p>
          <p>Serving {config.suburb} &amp; surrounding areas</p>
        </div>
      </div>
    </footer>
  );
}
