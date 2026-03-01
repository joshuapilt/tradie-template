import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Wrench, Droplets, Zap, Hammer, PaintBucket, Layers,
  Home, Leaf, Drill, Wind, FlameKindling, Settings
} from 'lucide-react';
import config, { TRADE_LABELS } from '@/lib/config';
import ContactCTA from '@/components/ContactCTA';

export const metadata: Metadata = {
  title: `Services | ${config.name}`,
  description: `Professional ${TRADE_LABELS[config.tradeType] ?? 'trade'} services in ${config.suburb}. ${config.services.map(s => s.name).join(', ')}.`,
};

const ICON_MAP: Record<string, React.ElementType> = {
  wrench: Wrench,
  droplets: Droplets,
  zap: Zap,
  hammer: Hammer,
  paintbucket: PaintBucket,
  layers: Layers,
  home: Home,
  leaf: Leaf,
  drill: Drill,
  wind: Wind,
  flame: FlameKindling,
  default: Settings,
};

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="py-16" style={{ background: `linear-gradient(135deg, var(--primary-dark), var(--primary))` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">Our Services</h1>
          <p className="mt-3 text-white/80 text-lg">
            Professional {TRADE_LABELS[config.tradeType] ?? 'trade'} services in {config.suburb} &amp; surrounding areas.
          </p>
          <nav className="mt-4 text-sm text-white/60 flex gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Services</span>
          </nav>
        </div>
      </section>

      {/* Services list */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {config.services.map((service, i) => {
              const Icon = ICON_MAP[service.icon?.toLowerCase()] ?? ICON_MAP.default;
              return (
                <div key={i} className="card flex gap-5">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--primary-light)' }}
                  >
                    <Icon size={26} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900 text-xl mb-2">{service.name}</h2>
                    <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
                    <Link
                      href="/contact"
                      className="mt-4 inline-flex items-center text-sm font-semibold gap-1 transition-colors"
                      style={{ color: 'var(--primary)' }}
                    >
                      Get a quote &rarr;
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
