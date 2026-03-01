import Link from 'next/link';
import { Phone, ArrowRight } from 'lucide-react';
import config from '@/lib/config';

export default function ContactCTA() {
  return (
    <section
      className="py-20"
      style={{ background: `linear-gradient(135deg, var(--primary-dark), var(--primary))` }}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-extrabold text-white md:text-4xl">
          Ready to Get Started?
        </h2>
        <p className="mt-4 text-white/80 text-lg">
          Call us today for a free, no-obligation quote. Fast response guaranteed.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`tel:${config.phone.replace(/\s/g, '')}`}
            className="inline-flex items-center justify-center gap-2 bg-white font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-50 transition-colors shadow-lg"
            style={{ color: 'var(--primary)' }}
          >
            <Phone size={20} />
            {config.phone}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-white/10 border-2 border-white/40 text-white font-semibold px-8 py-4 rounded-lg text-lg hover:bg-white/20 transition-colors"
          >
            Request a Quote
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
