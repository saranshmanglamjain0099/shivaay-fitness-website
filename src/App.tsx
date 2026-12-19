import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { defaultBrandConfig, type BrandConfiguration } from './config/brand';
import { activeGym } from './config/gym';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { Marquee } from './components/Marquee';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { GallerySection } from './components/GallerySection';
import { EquipmentSection } from './components/EquipmentSection';
import { TeamSection } from './components/TeamSection';
import { PricingSection } from './components/PricingSection';
import { EmblemPavilion } from './components/EmblemPavilion';
import { TrialBookingSection } from './components/TrialBookingSection';
import { Footer } from './components/Footer';
import { FreeTrialModal } from './components/FreeTrialModal';
import { InvertedCursor } from './components/InvertedCursor';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function App() {
  const gym = activeGym;
  const [brand, setBrand] = useState<BrandConfiguration>({
    ...defaultBrandConfig,
    clientTitle: gym.name,
    locationLabel: gym.shortLocation,
  });
  const [trialModalOpen, setTrialModalOpen] = useState(false);

  const openTrial = () => setTrialModalOpen(true);

  useEffect(() => {
    document.title = gym.seo.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', gym.seo.description);
    const favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (favicon) favicon.href = gym.logo.markUrl;
  }, [gym]);

  return (
    <div className="min-h-screen bg-night text-foam">
      <Header brand={brand} gym={gym} onBookTrial={openTrial} />

      <main>
        <HeroSection brand={brand} gym={gym} onBookTrial={openTrial} />

        <div className="border-y border-white/10 bg-deep py-4">
          <Marquee
            items={gym.marqueeTop}
            speed={28}
            itemClassName="display text-lg tracking-[0.12em] text-foam/80 sm:text-xl"
          />
        </div>

        <AboutSection gym={gym} onBookTrial={openTrial} />
        <ServicesSection gym={gym} onBookTrial={openTrial} />
        <GallerySection gym={gym} onBookTrial={openTrial} />
        <EquipmentSection gym={gym} onBookTrial={openTrial} />
        <TeamSection gym={gym} onBookTrial={openTrial} />
        <PricingSection gym={gym} onBookTrial={openTrial} />
        <EmblemPavilion
          brand={brand}
          gym={gym}
          onUpdateBrand={setBrand}
          onBookTrial={openTrial}
        />
        <TrialBookingSection gym={gym} />
      </main>

      <Footer brand={brand} gym={gym} onBookTrial={openTrial} />
      <FreeTrialModal gym={gym} open={trialModalOpen} onClose={() => setTrialModalOpen(false)} />
      <InvertedCursor />
    </div>
  );
}

export default App;
