import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Demo } from './components/Demo';
import { FAQ } from './components/FAQ';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { LegalDocType, LegalModal } from './components/LegalModal';
import { Preloader } from './components/Preloader';
import { Pricing } from './components/Pricing';
import { StoryProgressRail } from './components/StoryProgressRail';
import { Testimonials } from './components/Testimonials';
import { ProductPage } from './components/ProductPage';
import { NAV_ITEMS } from './data/siteContent';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  return window.location.pathname.replace(/\/$/, '') === '/product' ? <ProductPage /> : <HomePage />;
}

function HomePage() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [legalDoc, setLegalDoc] = useState<LegalDocType>(null);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      touchMultiplier: 1.3,
    });

    lenisRef.current = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener('resize', handleResize);
    window.addEventListener('load', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('load', handleResize);
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (menuOpen || legalDoc) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [menuOpen, legalDoc]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const triggers: ScrollTrigger[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top 42%',
          end: 'bottom 42%',
          onEnter: () => setActiveSection(id),
          onEnterBack: () => setActiveSection(id),
        })
      );
    });

    // Global smooth text reveal across all sections except Hero and Footer
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let textRevealCtx: gsap.Context | null = null;
    if (!prefersReduced) {
      const isCompact = window.innerWidth < 1024;
      textRevealCtx = gsap.context(() => {
        gsap.set('.section-text-reveal', {
          y: isCompact ? 8 : 14,
          opacity: 0,
          force3D: true,
        });

        ScrollTrigger.batch('.section-text-reveal', {
          start: isCompact ? 'top 99%' : 'top 94%',
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: isCompact ? 0.22 : 0.38,
              ease: 'power3.out',
              stagger: isCompact ? 0.015 : 0.035,
              force3D: true,
              clearProps: 'transform,opacity',
            });
          },
        });
      });
    }

    return () => {
      triggers.forEach((t) => t.kill());
      textRevealCtx?.revert();
    };
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    const headerOffset = window.innerWidth >= 1024 ? -72 : -64;

    if (lenisRef.current) {
      lenisRef.current.start();
      lenisRef.current.scrollTo(target, {
        offset: headerOffset,
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        force: true,
      });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY + headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
    setActiveSection(sectionId);
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#2B3142]">
      <Preloader />
      <StoryProgressRail activeSection={activeSection} onNavigate={scrollToSection} />

      <Header
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onMenuToggle={setMenuOpen}
      />

      <main>
        <Hero onNavigate={scrollToSection} />
        <About />
        <HowItWorks />
        <Features />
        <Demo />
        <Pricing onNavigate={scrollToSection} />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>

      <Footer onNavigate={scrollToSection} onOpenLegal={setLegalDoc} />

      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}
