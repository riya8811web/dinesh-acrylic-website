import React, { useState } from 'react';
import { VisualVariant } from '../data/catalog';

interface MaterialPreviewProps {
  variant: VisualVariant;
  customImageUrl?: string;
  alt: string;
  className?: string;
}

/**
 * Renders either an uploaded/configured product photo or a high-craft
 * studio material render simulating real optical acrylic refraction,
 * mirror reflection, polycarbonate ribbing, and LED diffusion.
 */
export const MaterialPreview: React.FC<MaterialPreviewProps> = ({
  variant,
  customImageUrl,
  alt,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (customImageUrl && !imgError) {
    return (
      <img
        src={customImageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  switch (variant) {
    case 'gold-mirror':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#12100b] ${className}`}
          aria-label={alt}
        >
          {/* Studio backdrop spotlight */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_28%,rgba(245,197,66,0.28),transparent_58%),linear-gradient(180deg,#18140d_0%,#0c0a07_100%)]" />
          {/* Pedestal */}
          <div className="absolute bottom-0 inset-x-0 h-[26%] bg-gradient-to-t from-[#080705] via-[#1c1813] to-[#26211a]" />
          <div className="absolute bottom-[25.5%] inset-x-[12%] h-[2px] bg-gradient-to-r from-transparent via-[#e5b43b]/40 to-transparent" />
          {/* Stacked laser-cut edge layers */}
          <div className="absolute left-[22%] bottom-[26%] w-[52%] h-[58%] preserve-3d">
            {[...Array(7)].map((_, idx) => (
              <div
                key={idx}
                className="absolute inset-0 rounded-[2px] border border-[#ffeb9e]/50"
                style={{
                  transform: `translate(${-idx * 7}px, ${-idx * 2}px) skewY(-6deg)`,
                  background:
                    'linear-gradient(180deg, #fce89a 0%, #c68e1e 50%, #5c3f08 100%)',
                  opacity: 0.9 - idx * 0.08,
                  boxShadow: '-2px 0 8px rgba(242,193,78,0.22)',
                }}
              />
            ))}
            {/* Front hero mirror face */}
            <div
              className="absolute inset-0 rounded-[2px] border border-[#fff0b3]/80 shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
              style={{
                transform: 'skewY(-6deg)',
                background:
                  'linear-gradient(132deg, #4b3309 0%, #b8841c 18%, #fff1b5 36%, #8d6312 50%, #f3c857 68%, #5b3e0a 84%, #e5b43b 100%)',
              }}
            >
              {/* Crisp studio architectural reflection bars */}
              <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_22%,rgba(255,255,255,0.55)_26%,transparent_30%,transparent_60%,rgba(255,248,214,0.35)_64%,transparent_69%)]" />
              <div className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-[#fff7d6] via-[#f0bc41] to-[#875e0f]" />
            </div>
          </div>
          {/* Soft floor reflection */}
          <div className="absolute bottom-[4%] left-[20%] right-[16%] h-[18%] bg-[radial-gradient(ellipse_at_50%_0%,rgba(242,193,78,0.32),transparent_72%)] blur-md" />
        </div>
      );

    case 'clear-cast':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#0a1014] ${className}`}
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.28),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(6,182,212,0.18),transparent_50%),linear-gradient(180deg,#0f181f_0%,#060a0d_100%)]" />
          {/* Dark slate plinth */}
          <div className="absolute bottom-0 inset-x-0 h-[28%] bg-gradient-to-t from-[#05080a] via-[#131d24] to-[#1e2c35]" />
          {/* Refracted cyan light beam on table */}
          <div className="absolute bottom-[10%] left-[8%] w-[82%] h-[16%] bg-[radial-gradient(ellipse_at_50%_30%,rgba(103,232,249,0.5),transparent_70%)] blur-md" />
          {/* Fanned thick clear cast slabs */}
          {[
            { x: '18%', r: -14, w: '40%', h: '50%', edge: 4 },
            { x: '27%', r: -7, w: '42%', h: '54%', edge: 7 },
            { x: '37%', r: 0, w: '44%', h: '58%', edge: 10 },
          ].map((slab, idx) => (
            <div
              key={idx}
              className="absolute bottom-[25%] rounded-[2px]"
              style={{
                left: slab.x,
                width: slab.w,
                height: slab.h,
                transform: `rotate(${slab.r}deg) skewY(-8deg)`,
                background:
                  'linear-gradient(135deg, rgba(224,247,255,0.22) 0%, rgba(255,255,255,0.06) 45%, rgba(34,211,238,0.18) 100%)',
                borderTop: '2px solid rgba(207,250,254,0.85)',
                borderLeft: `${slab.edge}px solid rgba(103,232,249,0.48)`,
                borderRight: '1px solid rgba(255,255,255,0.3)',
                borderBottom: '2px solid rgba(34,211,238,0.65)',
                boxShadow:
                  'inset 0 0 24px rgba(165,243,252,0.16), 0 18px 36px rgba(0,0,0,0.45)',
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(125deg,transparent_30%,rgba(255,255,255,0.28)_34%,transparent_39%)]" />
            </div>
          ))}
        </div>
      );

    case 'multicolor':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#f1f3f5] ${className}`}
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#e7eaee_0%,#d4d8df_68%,#b8bec8_100%)]" />
          <div className="absolute bottom-0 inset-x-0 h-[28%] bg-gradient-to-t from-[#a7aeb9] to-[#c7ccd4]" />
          {/* Staircase jewel-tone acrylic prism sheets */}
          {[
            { left: '12%', height: '38%', bg: 'linear-gradient(160deg,#f43f5e,#9f1239)', glow: 'rgba(225,29,72,0.45)', edge: '#fda4af' },
            { left: '26%', height: '44%', bg: 'linear-gradient(160deg,#10b981,#065f46)', glow: 'rgba(16,185,129,0.45)', edge: '#6ee7b7' },
            { left: '40%', height: '50%', bg: 'linear-gradient(160deg,#3b82f6,#1d4ed8)', glow: 'rgba(59,130,246,0.45)', edge: '#93c5fd' },
            { left: '54%', height: '56%', bg: 'linear-gradient(160deg,#8b5cf6,#5b21b6)', glow: 'rgba(139,92,246,0.45)', edge: '#c4b5fd' },
            { left: '68%', height: '62%', bg: 'linear-gradient(160deg,#fb923c,#c2410c)', glow: 'rgba(249,115,22,0.45)', edge: '#fdba74' },
          ].map((sheet, idx) => (
            <React.Fragment key={idx}>
              <div
                className="absolute bottom-[25%] w-[21%] rounded-[2px] opacity-95"
                style={{
                  left: sheet.left,
                  height: sheet.height,
                  background: sheet.bg,
                  transform: 'skewY(-8deg)',
                  borderLeft: `4px solid ${sheet.edge}`,
                  borderTop: `2px solid ${sheet.edge}`,
                  boxShadow: `0 12px 24px -6px ${sheet.glow}`,
                }}
              >
                <div className="absolute inset-0 bg-[linear-gradient(130deg,rgba(255,255,255,0.28)_0%,transparent_48%)]" />
              </div>
              {/* Colored table reflection */}
              <div
                className="absolute bottom-[6%] w-[18%] h-[18%] blur-md opacity-45"
                style={{ left: sheet.left, background: sheet.glow }}
              />
            </React.Fragment>
          ))}
        </div>
      );

    case 'pvc-sunboard':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#e5e7eb] ${className}`}
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_18%,#ffffff_0%,#e2e6eb_52%,#c9cfd8_100%)]" />
          <div className="absolute bottom-0 inset-x-0 h-[34%] bg-gradient-to-t from-[#a7aeb8] via-[#cfd4dc] to-[#dfe3e8]" />
          {/* Architectural isometric stack of crisp white matte 3mm PVC Sunboard sheets */}
          <div className="absolute inset-0 flex items-center justify-center pt-6">
            <div className="relative w-[68%] h-[42%]" style={{ transform: 'rotate(-5deg)' }}>
              {[...Array(8)].map((_, idx) => (
                <div
                  key={idx}
                  className="absolute inset-x-0 h-[62%] rounded-[2px]"
                  style={{
                    bottom: `${idx * 9}px`,
                    transform: `translateX(${idx % 2 === 0 ? 0 : 4}px) skewX(-28deg)`,
                    background:
                      idx === 7
                        ? 'linear-gradient(135deg, #ffffff 0%, #f1f3f5 62%, #e2e5ea 100%)'
                        : '#eef0f3',
                    borderBottom: '5px solid #cbd0d7',
                    borderLeft: '2px solid #dfe3e8',
                    boxShadow:
                      idx === 0
                        ? '0 18px 28px rgba(15,23,42,0.22)'
                        : '0 2px 4px rgba(15,23,42,0.08)',
                  }}
                />
              ))}
            </div>
          </div>
          {/* Clean corner dimension ticks */}
          <div className="absolute bottom-4 left-5 right-5 flex justify-between text-[10px] font-mono text-slate-600/80 uppercase tracking-wider">
            <span>3 mm Rigid Core</span>
            <span>8 × 4 ft</span>
          </div>
        </div>
      );

    case 'polycarbonate':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#101418] ${className}`}
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(148,197,233,0.28),transparent_58%),linear-gradient(180deg,#1c2329_0%,#0c0f13_100%)]" />
          <div className="absolute bottom-0 inset-x-0 h-[25%] bg-gradient-to-t from-[#090c0f] via-[#1a2026] to-[#262d35]" />
          {/* Left fluted twinwall sheet */}
          <div
            className="absolute left-[14%] bottom-[22%] w-[42%] h-[60%] rounded-[2px] border border-sky-100/55 overflow-hidden shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
            style={{
              transform: 'rotate(-8deg) skewY(-4deg)',
              background:
                'repeating-linear-gradient(90deg, rgba(224,242,254,0.28) 0px, rgba(224,242,254,0.28) 2px, rgba(148,197,233,0.08) 2px, rgba(148,197,233,0.08) 10px)',
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.34)_0%,transparent_45%,rgba(56,189,248,0.16)_100%)]" />
            {/* Ribbed top edge cross-section */}
            <div className="absolute bottom-0 inset-x-0 h-[8px] border-t border-white/50 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.65)_0px,rgba(255,255,255,0.65)_2px,transparent_2px,transparent_10px)]" />
          </div>
          {/* Right solid compact polycarbonate sheet */}
          <div
            className="absolute right-[13%] bottom-[21%] w-[40%] h-[62%] rounded-[2px] overflow-hidden shadow-[0_22px_44px_rgba(0,0,0,0.65)]"
            style={{
              transform: 'rotate(7deg) skewY(3deg)',
              background:
                'linear-gradient(135deg, rgba(241,245,249,0.26) 0%, rgba(148,163,184,0.08) 48%, rgba(226,232,240,0.32) 100%)',
              borderLeft: '6px solid rgba(226,232,240,0.72)',
              borderTop: '2px solid rgba(255,255,255,0.75)',
              borderRight: '1px solid rgba(255,255,255,0.35)',
              borderBottom: '2px solid rgba(226,232,240,0.55)',
            }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(122deg,transparent_25%,rgba(255,255,255,0.32)_32%,transparent_39%)]" />
          </div>
        </div>
      );

    case 'light-diffuser':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#d8dbe0] ${className}`}
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,#cfd3da_0%,#e4e6ea_55%,#c4c8d0_100%)]" />
          {/* Warm-to-cool LED backlit glow underneath sheets */}
          <div className="absolute bottom-[14%] left-[12%] right-[12%] h-[42%] rounded-full bg-[radial-gradient(ellipse_at_50%_65%,rgba(255,220,165,0.88),rgba(255,255,255,0.75)_45%,transparent_75%)] blur-xl" />
          {/* Three staggered glowing frosted opal sheets */}
          {[
            { bottom: '20%', w: '72%', tint: 'linear-gradient(95deg,#fff3d6 0%,#fffdf8 55%,#eef4fa 100%)', glow: '0 8px 28px rgba(251,191,36,0.38)' },
            { bottom: '32%', w: '68%', tint: 'linear-gradient(95deg,#fff8ea 0%,#ffffff 60%,#f1f6fb 100%)', glow: '0 8px 24px rgba(255,255,255,0.7)' },
            { bottom: '44%', w: '64%', tint: 'linear-gradient(95deg,#ffffff 0%,#f8fbff 55%,#eef3f8 100%)', glow: '0 10px 26px rgba(148,163,184,0.28)' },
          ].map((sheet, idx) => (
            <div
              key={idx}
              className="absolute left-1/2 -translate-x-1/2 h-[22%] rounded-[3px] border border-white/90"
              style={{
                bottom: sheet.bottom,
                width: sheet.w,
                transform: 'translateX(-50%) perspective(500px) rotateX(48deg)',
                background: sheet.tint,
                boxShadow: `${sheet.glow}, inset 0 0 24px rgba(255,255,255,0.95)`,
              }}
            />
          ))}
        </div>
      );

    case 'eva-sheets':
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#f4f4f6] ${className}`}
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#ffffff_0%,#eceef2_60%,#d8dce3_100%)]" />
          {/* Fanned closed-cell vibrant EVA foam sheets */}
          <div className="absolute inset-0 flex items-center justify-center">
            {[
              { color: '#18181b', rot: -26, y: 14 },
              { color: '#2563eb', rot: -15, y: 9 },
              { color: '#14b8a6', rot: -4, y: 5 },
              { color: '#facc15', rot: 7, y: 2 },
              { color: '#f97316', rot: 18, y: -1 },
              { color: '#e11d48', rot: 28, y: -4 },
            ].map((foam, idx) => (
              <div
                key={idx}
                className="absolute w-[34%] h-[54%] rounded-[6px] shadow-[0_14px_26px_rgba(15,23,42,0.18)]"
                style={{
                  backgroundColor: foam.color,
                  transform: `rotate(${foam.rot}deg) translateY(${foam.y}px)`,
                  transformOrigin: '50% 92%',
                  borderBottom: '5px solid rgba(0,0,0,0.2)',
                  backgroundImage:
                    'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
                  backgroundSize: '6px 6px',
                }}
              />
            ))}
          </div>
          <div className="absolute bottom-4 left-5 right-5 flex justify-between text-[10px] font-mono text-slate-600 uppercase tracking-wider">
            <span>Closed-Cell Foam</span>
            <span>Multi-Color</span>
          </div>
        </div>
      );

    case 'pvc-sheet':
    default:
      return (
        <div
          className={`relative h-full w-full overflow-hidden bg-[#dde1e6] ${className}`}
          aria-label={alt}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,#f8fafc_0%,#d9dde3_58%,#bfc6cf_100%)]" />
          {/* Rigid & flexible industrial PVC panels */}
          {[
            { left: '16%', h: '58%', bg: 'linear-gradient(155deg,#1e293b,#0f172a)', border: '#475569' },
            { left: '34%', h: '63%', bg: 'linear-gradient(155deg,#64748b,#334155)', border: '#94a3b8' },
            { left: '52%', h: '56%', bg: 'linear-gradient(155deg,#e2e8f0,#cbd5e1)', border: '#f8fafc' },
          ].map((panel, idx) => (
            <div
              key={idx}
              className="absolute bottom-[18%] w-[30%] rounded-[3px] shadow-[0_20px_36px_rgba(15,23,42,0.22)]"
              style={{
                left: panel.left,
                height: panel.h,
                background: panel.bg,
                transform: 'skewY(-7deg)',
                borderLeft: `4px solid ${panel.border}`,
                borderTop: `2px solid ${panel.border}`,
              }}
            >
              <div className="absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.22)_0%,transparent_48%)]" />
            </div>
          ))}
          <div className="absolute bottom-4 left-5 right-5 flex justify-between text-[10px] font-mono text-slate-700 uppercase tracking-wider">
            <span>Rigid & Flexible</span>
            <span>Waterproof</span>
          </div>
        </div>
      );
  }
};
