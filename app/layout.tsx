import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import config, { TRADE_COLORS } from '@/lib/config';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  openGraph: {
    title: config.metaTitle,
    description: config.metaDescription,
    type: 'website',
    url: `https://${config.domain}`,
  },
};

const colors = TRADE_COLORS[config.tradeType] ?? TRADE_COLORS.other;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <style>{`
          :root {
            --primary: ${colors.primary};
            --primary-dark: ${colors.dark};
            --primary-light: ${colors.light};
          }
        `}</style>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: config.name,
              telephone: config.phone,
              email: config.email,
              address: {
                '@type': 'PostalAddress',
                streetAddress: config.address,
                addressLocality: config.suburb,
                addressRegion: config.state,
                postalCode: config.postcode,
                addressCountry: 'AU',
              },
              url: `https://${config.domain}`,
              openingHours: `Mo-Fr ${config.hours.weekdays}`,
            }),
          }}
        />
      </head>
      <body className="bg-white">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
