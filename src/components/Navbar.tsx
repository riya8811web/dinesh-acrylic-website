import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/catalog';

interface NavbarProps {
  accentHex: string;
  bookingCount: number;
  onOpenQuote: () => void;
  onOpenBookings: () => void;
}

const NAV_LINKS = [
  { label: '3D Studio', href: '#studio' },
  { label: 'Products', href: '#products' },
  { label: 'Quality', href: '#quality' },
  { label: 'Calculator', href: '#calculator' },
  { label: 'Branches', href: '#branches' },
];

export const Navbar: React.FC<NavbarProps> = ({
  accentHex,
  bookingCount,
  onOpenQuote,
  onOpenBookings,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div
        className={`mx-auto max-w-[1380px] pointer-events-auto rounded-full border transition-all duration-300 ${
          scrolled
            ? 'bg-[#09090d]/85 border-white/15 backdrop-blur-xl shadow-[0_18px_50px_rgba(0,0,0,0.55)]'
            : 'bg-[#0c0c12]/55 border-white/10 backdrop-blur-md'
        }`}
      >
        <div className="flex items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 h-14 sm:h-16">
          {/* Brand Logo */}
          <a
            href="#studio"
            className="flex items-center gap-2.5 text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded-md"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-md font-display text-xs font-extrabold tracking-tight text-black transition-colors duration-500"
              style={{ backgroundColor: accentHex }}
            >
              {BUSINESS_INFO.brandShort}
            </span>
            <span className="font-display text-sm sm:text-[15px] font-bold tracking-[0.06em] uppercase">
              <span className="text-white/40 mr-2 font-light hidden sm:inline">|</span>
              {BUSINESS_INFO.brandName}
            </span>
          </a>

          {/* Center Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-white/75"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-1 relative after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 hover:after:w-full after:bg-white after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`tel:+${BUSINESS_INFO.phoneRaw}`}
              className="hidden xl:inline-flex items-center gap-1.5 text-[13px] font-mono tabular-nums text-white/80 hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5" style={{ color: accentHex }} />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>

            {bookingCount > 0 && (
              <button
                type="button"
                onClick={onOpenBookings}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-white/85 bg-white/10 hover:bg-white/15 border border-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Orders</span>
                <span className="font-mono tabular-nums text-white">{bookingCount}</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex items-center justify-center rounded-full px-4 sm:px-5 py-2 text-xs sm:text-[13px] font-semibold text-[#0a0a0c] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              style={{
                backgroundColor: accentHex,
                boxShadow: `0 0 26px ${accentHex}66`,
              }}
            >
              Get Instant Quote
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden pointer-events-auto mx-auto mt-2 max-w-[1380px] rounded-2xl border border-white/15 bg-[#0b0b10]/95 backdrop-blur-2xl p-4 shadow-2xl"
          >
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-white/85 hover:bg-white/10 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 px-2">
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 text-sm font-mono tabular-nums text-white"
              >
                <Phone className="h-4 w-4" style={{ color: accentHex }} />
                <span>Call {BUSINESS_INFO.phoneDisplay}</span>
              </a>
              {bookingCount > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBookings();
                  }}
                  className="text-xs font-medium underline underline-offset-4 text-white/80 cursor-pointer"
                >
                  View Bookings ({bookingCount})
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
