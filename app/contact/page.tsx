import type { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import config from '@/lib/config';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: `Contact Us | ${config.name}`,
  description: `Get in touch with ${config.name} for a free quote. Call ${config.phone} or fill in our contact form.`,
};

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="py-16" style={{ background: `linear-gradient(135deg, var(--primary-dark), var(--primary))` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold text-white">Get In Touch</h1>
          <p className="mt-3 text-white/80 text-lg">
            Request a free quote or ask us anything.
          </p>
          <nav className="mt-4 text-sm text-white/60 flex gap-2">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-white">Contact</span>
          </nav>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact details */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Details</h2>
              </div>

              <div className="card space-y-5">
                <a
                  href={`tel:${config.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--primary-light)' }}
                  >
                    <Phone size={20} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">Phone</p>
                    <p className="font-bold text-gray-900 group-hover:underline">{config.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${config.email}`}
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--primary-light)' }}
                  >
                    <Mail size={20} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">Email</p>
                    <p className="font-bold text-gray-900 group-hover:underline">{config.email}</p>
                  </div>
                </a>

                <div className="flex items-start gap-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--primary-light)' }}
                  >
                    <MapPin size={20} style={{ color: 'var(--primary)' }} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-0.5">Address</p>
                    <p className="font-bold text-gray-900">
                      {config.address}<br />
                      {config.suburb} {config.state} {config.postcode}
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center gap-3 mb-4">
                  <Clock size={18} style={{ color: 'var(--primary)' }} />
                  <h3 className="font-bold text-gray-900">Business Hours</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex justify-between">
                    <span className="text-gray-500">Mon – Fri</span>
                    <span className="font-medium">{config.hours.weekdays}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">Saturday</span>
                    <span className="font-medium">{config.hours.saturday}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-500">Sunday</span>
                    <span className="font-medium">{config.hours.sunday}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="card p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Request a Free Quote</h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
