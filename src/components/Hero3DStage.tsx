import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDownRight, ChevronLeft, ChevronRight, Layers, ShieldCheck, Star } from 'lucide-react';
import { HERO_FINISHES, HeroFinish, ProductImageSlot } from '../data/catalog';

interface Hero3DStageProps {
  activeFinishIndex: number;
  onSelectFinish: (index: number) => void;
  images: Record<ProductImageSlot, string>;
  onOrderFinish: (finish: HeroFinish) => void;
}

export const Hero3DStage: React.FC<Hero3DStageProps> = ({
  activeFinishIndex,
  onSelectFinish,
  images,
  onOrderFinish,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Smooth spring-damped cursor parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const tiltRotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const tiltRotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);
  const glareX = useTransform(smoothX, [-0.5, 0.5], ['10%', '90%']);
  const glareY = useTransform(smoothY, [-0.5, 0.5], ['10%', '90%']);
  const glareBackground = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(255,255,255,0.45) 0%, transparent 58%)`
  );

  const activeFinish = HERO_FINISHES[activeFinishIndex];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const prevFinish = () =>
    onSelectFinish((activeFinishIndex - 1 + HERO_FINISHES.length) % HERO_FINISHES.length);
  const nextFinish = () => onSelectFinish((activeFinishIndex + 1) % HERO_FINISHES.length);

  // Compute circular shortest offset for the 5-card 3D carousel
  const getRelativeOffset = (index: number) => {
    let diff = index - activeFinishIndex;
    const total = HERO_FINISHES.length;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="studio"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#060608] text-white pt-24 pb-12 sm:pt-28 sm:pb-16 flex flex-col justify-between"
    >
      {/* Dynamic color-shifting ambient radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          background: `radial-gradient(circle at 62% 46%, ${activeFinish.glowRgba} 0%, ${activeFinish.secondaryGlowRgba} 28%, rgba(6,6,8,0) 64%), radial-gradient(circle at 15% 80%, ${activeFinish.secondaryGlowRgba} 0%, transparent 45%)`,
        }}
      />

      {/* Subtle architectural micro-grid floor haze */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(circle at 55% 50%, black 20%, transparent 78%)',
        }}
      />

      {/* Giant low-opacity watermark typography behind the 3D sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center overflow-hidden select-none"
      >
        <motion.span
          key={activeFinish.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 0.055, y: 0, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-extrabold uppercase tracking-[-0.04em] whitespace-nowrap leading-none text-white"
          style={{ fontSize: 'clamp(4.5rem, 16vw, 17rem)' }}
        >
          {activeFinish.watermark}
        </motion.span>
      </div>

      {/* Minimal vertical dot navigation bar on right edge */}
      <div
        aria-label="Hero finish selector"
        className="hidden md:flex flex-col items-center gap-3 fixed right-5 top-1/2 -translate-y-1/2 z-40 rounded-full bg-black/35 backdrop-blur-md border border-white/10 px-2 py-3"
      >
        {HERO_FINISHES.map((finish, idx) => {
          const isActive = idx === activeFinishIndex;
          return (
            <button
              key={finish.id}
              type="button"
              onClick={() => onSelectFinish(idx)}
              title={finish.name}
              aria-label={`Select ${finish.name}`}
              className="group relative flex h-5 w-5 items-center justify-center cursor-pointer"
            >
              <span
                className="block rounded-full transition-all duration-300"
                style={{
                  width: isActive ? 10 : 6,
                  height: isActive ? 10 : 6,
                  backgroundColor: isActive ? finish.accentHex : 'rgba(255,255,255,0.35)',
                  boxShadow: isActive ? `0 0 12px ${finish.accentHex}` : 'none',
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Main Content Grid */}
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-white/65 tracking-wide mb-5">
              <span>New Delhi & Neemrana</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-white/90">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                5.0 Google Rating
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-white/80">
                <ShieldCheck className="h-3.5 w-3.5" style={{ color: activeFinish.accentHex }} />
                IndiaMART Verified
              </span>
            </div>

            <h1
              className="font-display font-extrabold uppercase tracking-[-0.03em] leading-[0.98] text-white text-balance"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              Not Just Sheets.{' '}
              <span
                className="transition-colors duration-700"
                style={{ color: activeFinish.accentHex }}
              >
                Pure Precision.
              </span>
            </h1>

            <p className="mt-5 text-[15px] sm:text-base text-white/70 leading-relaxed max-w-lg">
              India&apos;s Premier Wholesale Hub for Cast Acrylic, Gold Mirror, Polycarbonate &amp;
              Sunboard Sheets — custom-cut to your exact dimensions with CAD laser cutting.
            </p>

            {/* Dual CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOrderFinish(activeFinish)}
                className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[#0a0a0c] transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: activeFinish.accentHex,
                  boxShadow: `0 12px 34px -4px ${activeFinish.accentHex}70`,
                }}
              >
                <span>Order This Sheet</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href="#products"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] backdrop-blur-md px-6 py-3.5 text-sm font-medium text-white hover:bg-white/[0.12] hover:border-white/35 transition-all duration-200 whitespace-nowrap"
              >
                <Layers className="h-4 w-4 text-white/80" />
                <span>Explore All 7 Categories</span>
              </a>
            </div>

            {/* Active Finish Live Specs Readout */}
            <motion.div
              key={activeFinish.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 pt-6 border-t border-white/12 grid grid-cols-2 sm:grid-cols-4 gap-4"
            >
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                  Thickness
                </p>
                <p className="mt-1 text-sm font-semibold font-mono tabular-nums text-white">
                  {activeFinish.thickness}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                  Clarity
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{activeFinish.clarity}</p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                  Finish
                </p>
                <p className="mt-1 text-sm font-semibold text-white truncate">
                  {activeFinish.finishLabel}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-wider text-white/45">
                  Wholesale
                </p>
                <p
                  className="mt-1 text-sm font-bold font-mono tabular-nums"
                  style={{ color: activeFinish.accentHex }}
                >
                  {activeFinish.priceLabel}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Floating Carousel Stage */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              ref={stageRef}
              onPointerMove={handlePointerMove}
              onPointerEnter={() => setIsHovered(true)}
              onPointerLeave={handlePointerLeave}
              className="perspective-stage relative w-full h-[380px] sm:h-[470px] lg:h-[520px] flex items-center justify-center select-none"
            >
              {HERO_FINISHES.map((finish, idx) => {
                const offset = getRelativeOffset(idx);
                const isCenter = offset === 0;
                const absOffset = Math.abs(offset);
                const customImg = images[finish.imageSlot];

                // 3D carousel coordinates
                const translateX = offset * (absOffset === 1 ? 155 : 265);
                const translateZ = isCenter ? 60 : absOffset === 1 ? -90 : -220;
                const rotateY = offset * -24;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.78 : 0.62;
                const opacity = isCenter ? 1 : absOffset === 1 ? 0.72 : 0.38;

                return (
                  <motion.div
                    key={finish.id}
                    onClick={() => onSelectFinish(idx)}
                    animate={{
                      x: translateX,
                      z: translateZ,
                      y: isCenter ? -6 : absOffset * 14,
                      rotateY,
                      scale,
                      opacity,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 180,
                      damping: 26,
                      mass: 0.9,
                    }}
                    style={{ zIndex: 30 - absOffset * 10 }}
                    className={`absolute preserve-3d cursor-pointer ${
                      isCenter ? 'w-[220px] sm:w-[270px] h-[300px] sm:h-[365px]' : 'w-[200px] sm:w-[240px] h-[270px] sm:h-[325px]'
                    }`}
                  >
                    {/* Mouse-reactive parallax wrapper for active sheet */}
                    <motion.div
                      style={
                        isCenter
                          ? {
                              rotateY: tiltRotateY,
                              rotateX: tiltRotateX,
                            }
                          : undefined
                      }
                      className="relative w-full h-full preserve-3d"
                    >
                      {/* Extruded Laser-Cut Edge Thickness Stack (4 back depth planes) */}
                      {[1, 2, 3, 4].map((layer) => (
                        <div
                          key={layer}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-[8px] pointer-events-none"
                          style={{
                            transform: `translateZ(${-layer * 4}px)`,
                            border: `1.5px solid ${finish.edgeHighlight}80`,
                            backgroundColor: `${finish.edgeColor}33`,
                            boxShadow:
                              layer === 4 && isCenter
                                ? `0 36px 80px -10px rgba(0,0,0,0.85), 0 0 60px ${finish.glowRgba}`
                                : 'none',
                          }}
                        />
                      ))}

                      {/* Front Physical Acrylic Surface */}
                      <div
                        className="relative w-full h-full rounded-[8px] overflow-hidden border"
                        style={{
                          borderColor: `${finish.edgeHighlight}cc`,
                          background: finish.surfaceGradient,
                          boxShadow: isCenter
                            ? `inset 0 0 0 1px rgba(255,255,255,0.35), 0 22px 60px ${finish.glowRgba}`
                            : 'inset 0 0 0 1px rgba(255,255,255,0.18)',
                        }}
                      >
                        {/* Uploaded real photo override mapped onto 3D sheet */}
                        {customImg && (
                          <img
                            src={customImg}
                            alt={finish.name}
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover mix-blend-normal opacity-92"
                          />
                        )}

                        {/* Optical reflection mesh for Clear Cast */}
                        {finish.isTransparent && !customImg && (
                          <div
                            className="absolute inset-0 opacity-45"
                            style={{
                              backgroundImage:
                                'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
                              backgroundSize: '28px 28px',
                            }}
                          />
                        )}

                        {/* Specular brushed diagonal studio sheen */}
                        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(122deg,transparent_18%,rgba(255,255,255,0.38)_26%,transparent_33%,transparent_64%,rgba(255,255,255,0.22)_71%,transparent_77%)]" />

                        {/* Idle moving light sweep on center sheet */}
                        {isCenter && (
                          <div className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-idle-sheen" />
                        )}

                        {/* Pointer-tracking Fresnel glare spot */}
                        {isCenter && isHovered && (
                          <motion.div
                            className="pointer-events-none absolute inset-0"
                            style={{ background: glareBackground }}
                          />
                        )}

                        {/* Laser-cut polished side edge highlight */}
                        <div
                          className="pointer-events-none absolute top-0 bottom-0 left-0 w-[5px]"
                          style={{
                            background: `linear-gradient(180deg, ${finish.edgeHighlight} 0%, ${finish.edgeColor} 50%, ${finish.edgeHighlight} 100%)`,
                          }}
                        />

                        {/* Subtle sheet label plate inside bottom glass */}
                        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/75 via-black/35 to-transparent">
                          <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-white/75">
                            {finish.thickness}
                          </p>
                          <p className="mt-0.5 font-display text-base sm:text-lg font-bold text-white leading-tight">
                            {finish.name}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}

              {/* Ground Contact Shadow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 w-[320px] sm:w-[460px] h-12 rounded-full blur-2xl transition-colors duration-700"
                style={{ backgroundColor: activeFinish.glowRgba }}
              />
            </div>

            {/* Bottom Finish Selector Controls */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
              <button
                type="button"
                onClick={prevFinish}
                aria-label="Previous finish"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] p-1 backdrop-blur-md">
                {HERO_FINISHES.map((finish, idx) => {
                  const active = idx === activeFinishIndex;
                  return (
                    <button
                      key={finish.id}
                      type="button"
                      onClick={() => onSelectFinish(idx)}
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-white/15 text-white shadow-sm'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      <span
                        className="h-2.5 w-2.5 rounded-full shrink-0 border border-white/30"
                        style={{ backgroundColor: finish.swatchHex }}
                      />
                      <span className="hidden sm:inline">{finish.shortName}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={nextFinish}
                aria-label="Next finish"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white/80 hover:bg-white/15 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle scroll indicator line */}
      <div className="relative z-10 mx-auto max-w-[1380px] w-full px-5 sm:px-8 pt-6 flex items-center justify-between text-xs text-white/45 font-mono">
        <span>Pick Your Finish — Click Any Floating Sheet</span>
        <a href="#quality" className="hover:text-white transition-colors">
          Scroll to Explore ↓
        </a>
      </div>
    </section>
  );
};
