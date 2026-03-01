import type { Metadata } from 'next';
import { CheckCircle, Award, MapPin } from 'lucide-react';
import Link from 'next/link';
import config, { TRADE_LABELS } from '@/lib/config';
import ContactCTA from '@/components/ContactCTA';

export const metadata: Metadata = {
  title: `About Us | ${config.name}`,
  description: `Learn about ${config.name} — ${config.yearsInBusiness}+ years serving ${config.suburb} and surrounding areas.`,
};

export default function AboutPage() {
  const tradeLabel = TRADE_LABELS[config.tradeType] ?? 'Tradesperson';
  const paragraphs = config.bio.split('\n').filter(Boolean);

  return (
    <>
      {/* Page header */}
      <section className="py-16" style={{ background: `linear-gradient(135deg, var(--primary-dark), var(--primary))` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">About {config.name}</h1>
          <p className="mt-3 text-white/80 text-lg">{config.tagline}</p>
          <nav className="mt-4 text-sm text-white/60 flex gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">About</span>
          </nav>
        </div>
      </section>

      {/* Bio */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">
            <div>
              <h2 className="section-heading">Our Story</h2>
              <div className="mt-6 space-y-4">
                {paragraphs.map((p, i) => (
                  <p key={i} className="text-gray-600 leading-relaxed">{p}</p>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {/* Highlights card */}
              <div className="card">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Why Choose Us</h3>
                <ul className="space-y-3">
                  {[
                    `Licensed & certified ${tradeLabel}`,
                    'Fully insured — public liability & workers comp',
                    `${config.yearsInBusiness}+ years serving ${config.suburb}`,
                    'Upfront pricing, no hidden charges',
                    'Respect for your home and property',
                    'Guaranteed workmanship',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-gray-700 text-sm">
                      <CheckCircle size={16} className="shrink-0" style={{ color: 'var(--primary)' }} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Credentials card */}
              <div className="card">
                <h3 className="font-bold text-gray-900 text-lg mb-4">Credentials</h3>
                <div className="space-y-3">
                  {config.licenseNumber && (
                    <div className="flex items-center gap-3">
                      <Award size={18} className="shrink-0" style={{ color: 'var(--primary)' }} />
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">License Number</p>
                        <p className="font-semibold text-gray-900">{config.licenseNumber}</p>
                      </div>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="shrink-0" style={{ color: 'var(--primary)' }} />
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide">Service Area</p>
                      <p className="font-semibold text-gray-900">{config.suburb} &amp; surrounding {config.state}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
