import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { THICKNESS_SPECS } from '../data/catalog';

interface EngineeringBentoProps {
  accentHex: string;
}

const QUALITY_POINTS = [
  {
    title: '100% Virgin Cast Acrylic',
    detail: 'UV-resistant MMA formulation with zero yellowing over years of outdoor use.',
  },
  {
    title: 'Mirror-Grade Reflective Coating',
    detail: 'Vacuum-metallized finish sealed behind scratch-protected masking film.',
  },
  {
    title: 'CNC & Laser-Cut Friendly',
    detail: 'Clean, bubble-free, flame-polished edges straight off the cutting bed.',
  },
  {
    title: 'Wholesale Factory Rates',
    detail: 'Direct bulk dispatch across India from our New Delhi & Neemrana hubs.',
  },
];

const RANGE_STATS = [
  { value: '7', label: 'Core Categories', sub: 'Acrylic, Mirror, Polycarbonate, Sunboard, PVC, Diffuser & EVA' },
  { value: '100+', label: 'Color Shades', sub: 'Opaque, translucent, pastel, fluorescent & metallic mirrors' },
  { value: '5.0★', label: 'Google Rating', sub: 'Verified reviews across Paharganj Delhi & Neemrana RIICO' },
  { value: '2', label: 'Major Hubs', sub: 'New Delhi (Main Branch) & Neemrana Industrial Area' },
];

export const EngineeringBento: React.FC<EngineeringBentoProps> = ({ accentHex }) => {
  const [selectedThicknessIdx, setSelectedThicknessIdx] = useState(2); // Default 5mm
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rx = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 150,
    damping: 22,
  });
  const ry = useSpring(useTransform(mouseX, [-0.5, 0.5], [-18, 18]), {
    stiffness: 150,
    damping: 22,
  });

  const activeSpec = THICKNESS_SPECS[selectedThicknessIdx];

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="quality"
      className="relative bg-[#070709] text-white py-20 sm:py-28 border-t border-white/[0.08]"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p
            className="text-xs font-mono uppercase tracking-[0.18em] mb-3 transition-colors duration-500"
            style={{ color: accentHex }}
          >
            Industrial Precision
          </p>
          <h2
            className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-white text-balance"
            style={{ fontSize: 'clamp(2rem, 3.8vw, 3.25rem)' }}
          >
            Optical clarity engineered for trade fabricators.
          </h2>
        </div>

        {/* 3-Column Bento Dark Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {/* Column 1: Optical Power — Interactive 3D Sheet Stack */}
          <div
            ref={cardRef}
            onPointerMove={handleMove}
            onPointerLeave={handleLeave}
            className="relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0e13] p-6 sm:p-7 overflow-hidden"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-white/50">
                Optical Power
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Edge Thickness Matrix
              </h3>
              <p className="mt-1.5 text-sm text-white/60">
                Move cursor to tilt the 3D sheet stack. Select any gauge from 2 mm to 25 mm.
              </p>
            </div>

            {/* 3D Tilt Stack Visual */}
            <div className="perspective-stage my-8 flex items-center justify-center h-[210px]">
              <motion.div
                style={{ rotateX: rx, rotateY: ry }}
                className="preserve-3d relative w-[210px] h-[120px] flex items-center justify-center"
              >
                {THICKNESS_SPECS.map((spec, idx) => {
                  const isActive = idx === selectedThicknessIdx;
                  const yOffset = (idx - 2.5) * 22;
                  const zOffset = isActive ? 34 : -idx * 4;
                  return (
                    <button
                      key={spec.mm}
                      type="button"
                      onClick={() => setSelectedThicknessIdx(idx)}
                      aria-label={`Inspect ${spec.label} acrylic thickness`}
                      className="absolute inset-x-0 rounded-[4px] transition-all duration-300 cursor-pointer"
                      style={{
                        height: `${Math.max(10, spec.edgePx + 8)}px`,
                        transform: `translateY(${yOffset}px) translateZ(${zOffset}px) rotateX(62deg)`,
                        background: isActive
                          ? `linear-gradient(90deg, ${accentHex}66, rgba(255,255,255,0.28), ${accentHex}55)`
                          : 'linear-gradient(90deg, rgba(255,255,255,0.12), rgba(255,255,255,0.04), rgba(255,255,255,0.12))',
                        border: isActive
                          ? `1.5px solid ${accentHex}`
                          : '1px solid rgba(255,255,255,0.18)',
                        boxShadow: isActive ? `0 0 28px ${accentHex}55` : 'none',
                      }}
                    >
                      <span className="sr-only">{spec.label}</span>
                    </button>
                  );
                })}
              </motion.div>
            </div>

            {/* Gauge Selector Buttons */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {THICKNESS_SPECS.map((spec, idx) => {
                  const isActive = idx === selectedThicknessIdx;
                  return (
                    <button
                      key={spec.mm}
                      type="button"
                      onClick={() => setSelectedThicknessIdx(idx)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-mono tabular-nums font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'text-black'
                          : 'bg-white/[0.06] text-white/70 hover:bg-white/[0.12] hover:text-white'
                      }`}
                      style={isActive ? { backgroundColor: accentHex } : undefined}
                    >
                      {spec.label}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-white/10 text-xs">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-mono text-white/90 font-semibold">{activeSpec.clarity}</span>
                  <span className="font-mono tabular-nums text-white/50">
                    {activeSpec.numeric === 12 ? '12–25 mm Range' : `${activeSpec.numeric}.0 mm Gauge`}
                  </span>
                </div>
                <p className="text-white/60 leading-relaxed">{activeSpec.useCase}</p>
              </div>
            </div>
          </div>

          {/* Column 2: The Range — Oversized Bold Numbers */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0e13] p-6 sm:p-7">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-white/50">
                The Range
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Built for Wholesale Scale
              </h3>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-8 flex-1 content-center">
              {RANGE_STATS.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <span
                    className="font-display font-extrabold tabular-nums tracking-[-0.04em] leading-none"
                    style={{
                      fontSize: 'clamp(2.4rem, 3.8vw, 3.6rem)',
                      color: stat.value === '5.0★' ? accentHex : '#ffffff',
                    }}
                  >
                    {stat.value}
                  </span>
                  <span className="mt-2.5 text-sm font-semibold text-white">{stat.label}</span>
                  <span className="mt-1 text-xs text-white/55 leading-relaxed">{stat.sub}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/60">
              <span>95% Response Rate</span>
              <span>Pan-India Dispatch</span>
            </div>
          </div>

          {/* Column 3: Quality by Design Checklist */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0d0e13] p-6 sm:p-7">
            <div>
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-white/50">
                Quality by Design
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-white">
                Every Sheet Inspected
              </h3>
              <p className="mt-1.5 text-sm text-white/60">
                Factory-direct stock packed with protective film for damage-free transport.
              </p>
            </div>

            <ul className="mt-8 space-y-5 flex-1">
              {QUALITY_POINTS.map((item) => (
                <li key={item.title} className="flex items-start gap-3.5">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2.5 w-2.5 rounded-full shrink-0 transition-colors duration-500"
                    style={{
                      backgroundColor: accentHex,
                      boxShadow: `0 0 12px ${accentHex}`,
                    }}
                  />
                  <div>
                    <p className="text-[15px] font-semibold text-white leading-snug">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs text-white/60 leading-relaxed">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/70">
              <span className="font-mono">GST Verified Supply</span>
              <a
                href="#calculator"
                className="font-semibold hover:underline underline-offset-4 transition-colors"
                style={{ color: accentHex }}
              >
                Open Cut Estimator →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
