import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import config, { TRADE_LABELS } from '@/lib/config';

const highlights = [
  `Licensed ${TRADE_LABELS[config.tradeType] ?? 'Tradesperson'}`,
  'Fully insured & qualified',
  `${config.yearsInBusiness}+ years local experience`,
  'Upfront, honest pricing',
];

export default function AboutSnippet() {
  // First paragraph of bio only
  const excerpt = config.bio.split('\n').filter(Boolean)[0] ?? config.bio.slice(0, 200);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual placeholder */}
          <div
            className="rounded-2xl h-72 lg:h-full min-h-64 flex items-center justify-center order-last lg:order-first"
            style={{ background: `linear-gradient(135deg, var(--primary-light), var(--primary-dark))` }}
          >
            <div className="text-center text-white p-8">
              <div className="text-7xl font-black opacity-30">{config.name.charAt(0)}</div>
              <p className="font-semibold mt-2 opacity-80">{config.name}</p>
              <p className="text-sm opacity-60">{config.suburb}, {config.state}</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--primary)' }}>
              About Us
            </p>
            <h2 className="section-heading">Why Choose {config.name}?</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">{excerpt}</p>

            <ul className="mt-6 space-y-3">
              {highlights.map((h) => (
                <li key={h} className="flex items-center gap-3">
                  <CheckCircle size={18} className="shrink-0" style={{ color: 'var(--primary)' }} />
                  <span className="text-gray-700">{h}</span>
                </li>
              ))}
            </ul>

            <Link href="/about" className="btn-primary mt-8 inline-flex">
              More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
