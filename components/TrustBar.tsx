import { ShieldCheck, Star, Clock, DollarSign } from 'lucide-react';
import config from '@/lib/config';

const items = [
  {
    icon: Clock,
    label: `${config.yearsInBusiness}+ Years`,
    sub: 'Experience',
  },
  {
    icon: ShieldCheck,
    label: 'Licensed & Insured',
    sub: 'Fully Qualified',
  },
  {
    icon: Star,
    label: '5-Star Rated',
    sub: 'Google Reviews',
  },
  {
    icon: DollarSign,
    label: 'Free Quotes',
    sub: 'No Hidden Fees',
  },
];

export default function TrustBar() {
  return (
    <section className="border-b border-gray-100 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                style={{ background: 'var(--primary-light)' }}
              >
                <item.icon size={20} style={{ color: 'var(--primary)' }} />
              </div>
              <div>
                <p className="font-bold text-gray-900 text-sm leading-tight">{item.label}</p>
                <p className="text-gray-500 text-xs">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
