import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

const HERO_IMG = '/hero img.png';

export function Hero({ onNavigate }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-line-inner', {
        yPercent: 112,
        opacity: 0,
        duration: 0.48,
        ease: 'power4.out',
        stagger: 0.05,
        clearProps: 'transform,opacity',
      });

      gsap.from('.hero-right-copy', {
        y: 16,
        opacity: 0,
        duration: 0.42,
        ease: 'power3.out',
        delay: 0.1,
        clearProps: 'transform,opacity',
      });

      gsap.fromTo(
        '.hero-pano-img',
        { scale: 1.07, yPercent: -2.5 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: '.hero-pano-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex flex-col justify-end overflow-hidden bg-[#FFFFFF] pt-20 sm:pt-24 lg:pt-24"
    >
      {/* Top Asymmetric Masthead */}
      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-10 pb-6 sm:pb-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-8">
            <h1 className="display-hero text-[#08165A]">
              <span className="line-mask">
                <span className="hero-line-inner line-mask-inner">
                 One Map of Every
                </span>
              </span>
              <span className="line-mask">
                <span className="hero-line-inner line-mask-inner">
                  Supplier and Every <span className="text-[#F96501]">Risk.</span>
                </span>
              </span>
            </h1>
          </div>

          <div className="hero-right-copy lg:col-span-4 lg:pb-1.5">
            <p className="text-[0.98rem] leading-[1.7] text-[#3F4659]">
              Gain clearer visibility into your supplier network, monitor operational risks, and
              support informed procurement decisions with structured supplier intelligence.
            </p>

            <div className="mt-6 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center">
              <a
                href="/product"
                className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-full bg-[#F96501] px-6 py-3.5 text-[0.9375rem] font-medium text-white transition-colors duration-200 hover:bg-[#e05900] whitespace-nowrap shrink-0"
              >
                <span>Explore Platform</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onNavigate('demo')}
                className="inline-flex w-full md:w-auto items-center justify-center rounded-full bg-[#F2F2F2] px-6 py-3.5 text-[0.9375rem] font-medium text-[#08165A] transition-colors duration-200 hover:bg-[#08165A] hover:text-white whitespace-nowrap shrink-0"
              >
                Request a Demo
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Edge-to-Edge Panoramic Artwork Band */}
      <div className="hero-pano-band relative w-full overflow-hidden bg-[#ECECEE]">
        <div className="aspect-[16/10] sm:aspect-[16/7] lg:aspect-[21/8] w-full overflow-hidden">
          {!imgFailed ? (
            <img
              src={HERO_IMG}
              alt="Sculptural deep navy ceramic and burnt orange rods forming Synapitory supplier network intelligence"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="hero-pano-img h-full w-full object-cover object-center will-change-transform"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#08165A] text-white">
              <span className="font-[var(--font-display)] text-lg font-medium">
                Synapitory Supplier Network
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
