import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/siteContent';
import { SynapitoryLogo } from './SynapitoryLogo';

interface HeaderProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onMenuToggle?: (open: boolean) => void;
}

export function Header({ activeSection, onNavigate, onMenuToggle }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    onMenuToggle?.(mobileOpen);
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen, onMenuToggle]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    document.body.style.overflow = '';
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-white/95 backdrop-blur-md border-b border-[#E0E2E7]'
            : 'bg-[#F2F2F2]/70 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6 lg:h-[72px] lg:px-10">
          {/* Brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            aria-label="Synapitory Home"
            className="whitespace-nowrap shrink-0 focus-visible:rounded-sm"
          >
            <SynapitoryLogo variant="light" />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-[0.875rem] font-normal whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#08165A] font-medium'
                      : 'text-[#5C6275] hover:text-[#08165A]'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-0 right-0 bottom-0.5 h-[2px] origin-left bg-[#F96501] transition-transform duration-300 ease-out ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/product"
              className="header-cta-uiverse hidden lg:inline-flex shrink-0"
            >
              <span className="header-cta-uiverse-txt">Synap Core</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E0E2E7] bg-white text-[#08165A] transition-colors hover:border-[#08165A]/30"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-40 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-[#08165A]/25 backdrop-blur-[2px]"
          onClick={() => setMobileOpen(false)}
        />
        <nav
          aria-label="Mobile navigation"
          className={`absolute top-16 left-0 right-0 max-h-[calc(100dvh-4rem)] overflow-y-auto bg-white border-b border-[#E0E2E7] px-5 py-6 transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
        >
          <ul className="flex flex-col divide-y divide-[#E0E2E7]/70">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between py-3.5 text-[1rem] transition-colors ${
                      isActive
                        ? 'text-[#08165A] font-medium'
                        : 'text-[#4A5064] hover:text-[#08165A]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-6 rounded-full bg-[#F96501]" aria-hidden="true" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 pt-2">
            <a
              href="/product"
              className="header-cta-uiverse flex w-full !h-12"
            >
              <span className="header-cta-uiverse-txt">Synap Core</span>
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
