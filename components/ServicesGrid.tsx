import Link from 'next/link';
import {
  Wrench, Droplets, Zap, Hammer, PaintBucket, Layers,
  Home, Leaf, Drill, Wind, FlameKindling, Settings
} from 'lucide-react';
import config from '@/lib/config';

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

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-heading">Our Services</h2>
          <p className="section-sub mx-auto mt-3">
            Professional, reliable work — done right the first time.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {config.services.map((service) => {
            const Icon = ICON_MAP[service.icon?.toLowerCase()] ?? ICON_MAP.default;
            return (
              <div key={service.name} className="card group">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors"
                  style={{ background: 'var(--primary-light)' }}
                >
                  <Icon size={22} style={{ color: 'var(--primary)' }} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{service.name}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="btn-outline">
            See All Services
          </Link>
        </div>
      </div>
    </section>
  );
}
