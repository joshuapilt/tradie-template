import Hero from '@/components/Hero';
import TrustBar from '@/components/TrustBar';
import ServicesGrid from '@/components/ServicesGrid';
import AboutSnippet from '@/components/AboutSnippet';
import FAQ from '@/components/FAQ';
import Testimonials from '@/components/Testimonials';
import ContactCTA from '@/components/ContactCTA';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <AboutSnippet />
      <Testimonials />
      <FAQ />
      <ContactCTA />
    </>
  );
}
