import Link from 'next/link';
import { Phone, ChevronRight } from 'lucide-react';
import config, { TRADE_LABELS } from '@/lib/config';

export default function Hero() {
  const tradeLabel = TRADE_LABELS[config.tradeType] ?? 'Tradesperson';
  const topServices = config.services.slice(0, 2).map((s) => s.name).join(' & ');

  return (
    <section
      className="relative overflow-hidden"
      style={{ background: `linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 60%, #1e40af 100%)` }}
    >
      {/* Subtle pattern overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm font-medium px-3 py-1 rounded-full mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            {config.yearsInBusiness}+ Years Serving {config.suburb}
          </div>

          {/* Headline */}
          <h1 className="text-4xl font-extrabold text-white leading-tight md:text-5xl lg:text-6xl">
            {config.suburb}&apos;s Trusted<br />
            <span className="text-yellow-300">{tradeLabel}</span>
          </h1>

          <p className="mt-4 text-lg text-white/80 leading-relaxed">
            {topServices} — and more. Licensed, insured, and ready to help.
          </p>

          <p className="mt-2 text-white/60 text-sm">
            Servicing {config.suburb} &amp; surrounding {config.state} areas
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href={`tel:${config.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-2 bg-white font-bold text-[var(--primary)] px-7 py-4 rounded-lg text-lg hover:bg-gray-50 transition-colors shadow-lg"
            >
              <Phone size={20} />
              {config.phone}
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white/30 text-white font-semibold px-7 py-4 rounded-lg text-lg hover:bg-white/20 transition-colors"
            >
              Get a Free Quote
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
