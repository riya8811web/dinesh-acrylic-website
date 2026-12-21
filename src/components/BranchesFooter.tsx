import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  ImagePlus,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/catalog';

interface BranchesFooterProps {
  accentHex: string;
  adminMode: boolean;
  onToggleAdminMode: () => void;
  onOpenPhotoSwitcher: () => void;
  onOpenQuote: () => void;
  onOpenBookings: () => void;
  bookingCount: number;
}

export const BranchesFooter: React.FC<BranchesFooterProps> = ({
  accentHex,
  adminMode,
  onToggleAdminMode,
  onOpenPhotoSwitcher,
  onOpenQuote,
  onOpenBookings,
  bookingCount,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  return (
    <>
      <footer
        id="branches"
        className="relative bg-[#050507] text-white border-t border-white/10 pt-20 pb-10"
      >
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
          {/* Contact & Sales Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/10">
            <div className="max-w-2xl">
              <p
                className="text-xs font-mono uppercase tracking-[0.18em] mb-3 transition-colors duration-500"
                style={{ color: accentHex }}
              >
                Contact &amp; Sales Hubs
              </p>
              <h2
                className="font-display font-extrabold tracking-[-0.03em] leading-[1.04] text-white text-balance"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.2rem)' }}
              >
                Two Wholesale Hubs. Pan-India Dispatch.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenQuote}
                className="rounded-full px-6 py-3 text-sm font-bold text-[#09090c] transition-transform hover:scale-[1.02] cursor-pointer"
                style={{ backgroundColor: accentHex }}
              >
                Schedule Pickup / Quote
              </button>
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-sm font-mono tabular-nums text-white hover:bg-white/[0.1] transition-colors"
              >
                <Phone className="h-4 w-4" style={{ color: accentHex }} />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Dual Branch Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-12">
            {BUSINESS_INFO.branches.map((branch) => {
              const isCopied = copiedId === branch.id;
              return (
                <div
                  key={branch.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c11] p-6 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p
                          className="text-xs font-mono uppercase tracking-[0.14em]"
                          style={{ color: accentHex }}
                        >
                          {branch.hubName}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-white">
                          {branch.label}
                        </h3>
                      </div>
                      <MapPin className="h-5 w-5 text-white/45 shrink-0 mt-1" />
                    </div>

                    <p className="mt-4 text-sm text-white/75 leading-relaxed">{branch.address}</p>
                    <p className="mt-3 text-xs font-mono text-white/50">{branch.features}</p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleCopy(branch.id, branch.address)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] hover:bg-white/[0.1] px-3 py-2 text-xs font-medium text-white/85 transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Address Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        branch.mapQuery
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold hover:underline underline-offset-4 text-white/85"
                    >
                      Open in Google Maps →
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Business Details & Trust Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-8 border-t border-b border-white/10">
            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                Phone &amp; Landline
              </p>
              <a
                href={`tel:+${BUSINESS_INFO.phoneRaw}`}
                className="mt-1.5 block text-sm font-mono tabular-nums font-semibold text-white hover:underline"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <a
                href={`tel:${BUSINESS_INFO.landline.replace(/-/g, '')}`}
                className="mt-1 block text-xs font-mono tabular-nums text-white/60 hover:text-white"
              >
                Landline: {BUSINESS_INFO.landline}
              </a>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                GST &amp; Legal Entity
              </p>
              <p className="mt-1.5 text-sm font-semibold text-white">{BUSINESS_INFO.legalName}</p>
              <button
                type="button"
                onClick={() => handleCopy('gst', BUSINESS_INFO.gst)}
                className="mt-1 inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-white/65 hover:text-white cursor-pointer"
              >
                <span>GST: {BUSINESS_INFO.gst}</span>
                {copiedId === 'gst' ? (
                  <Check className="h-3 w-3 text-emerald-400" />
                ) : (
                  <Copy className="h-3 w-3 opacity-60" />
                )}
              </button>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                Business Hours
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium text-white">
                <Clock className="h-3.5 w-3.5 text-white/55 shrink-0" />
                <span>Mon – Sat, 10 AM – 7 PM</span>
              </p>
              <p className="mt-1 text-xs text-white/55">{BUSINESS_INFO.hoursClosed}</p>
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                Verified Trust
              </p>
              <div className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-white">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400 shrink-0" />
                <span>5.0★ Google · IndiaMART</span>
              </div>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Payment Protected · 95% Response</span>
              </p>
            </div>
          </div>

          {/* Bottom Legal + Subtle Admin Photo Switcher Controls */}
          <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
            <p>
              © {new Date().getFullYear()} {BUSINESS_INFO.brandName} ({BUSINESS_INFO.legalName}) ·{' '}
              {BUSINESS_INFO.website}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBookings}
                className="hover:text-white transition-colors cursor-pointer"
              >
                My Bookings ({bookingCount})
              </button>

              <button
                type="button"
                onClick={() => {
                  onToggleAdminMode();
                  if (!adminMode) onOpenPhotoSwitcher();
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 border transition-colors cursor-pointer ${
                  adminMode
                    ? 'border-amber-400/60 bg-amber-400/15 text-amber-300'
                    : 'border-white/15 bg-white/[0.04] text-white/65 hover:text-white'
                }`}
              >
                <ImagePlus className="h-3.5 w-3.5" />
                <span>Admin Photo Switcher{adminMode ? ' (On)' : ''}</span>
              </button>

              {adminMode && (
                <button
                  type="button"
                  onClick={onOpenPhotoSwitcher}
                  className="text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer"
                >
                  Manage Slots
                </button>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Floating WhatsApp Button (compact for mobile sticky cap) */}
      <a
        href={buildWhatsAppUrl(
          'Hello Dinesh Acrylic House, I would like a wholesale quotation for acrylic / polycarbonate / sunboard sheets.'
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order or chat on WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 text-sm font-semibold shadow-[0_14px_34px_rgba(16,185,129,0.45)] transition-all hover:scale-105 active:scale-95"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Order</span>
      </a>
    </>
  );
};
