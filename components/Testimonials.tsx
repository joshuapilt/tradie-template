import { Star } from 'lucide-react';
import config from '@/lib/config';

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          fill={i < count ? 'var(--primary)' : 'none'}
          style={{ color: 'var(--primary)' }}
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const reviews = config.testimonials.slice(0, 3);
  if (reviews.length === 0) return null;

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-heading">What Our Customers Say</h2>
          <p className="section-sub mx-auto mt-3">
            Don&apos;t just take our word for it.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((t, i) => (
            <div key={i} className="card">
              <Stars count={t.rating} />
              <blockquote className="mt-4 text-gray-700 leading-relaxed text-sm italic">
                &ldquo;{t.text}&rdquo;
              </blockquote>
              <div className="mt-4 flex items-center gap-2">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ background: 'var(--primary)' }}
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.suburb}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
