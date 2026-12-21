import React, { useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  FileCode2,
  MessageCircle,
  Scissors,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CALC_CATEGORIES,
  CalcCategoryKey,
  formatINR,
  THICKNESS_SPECS,
} from '../data/catalog';

export interface CalculatorOrderDraft {
  productLabel: string;
  thickness: string;
  colorName: string;
  dimensionsText: string;
  quantity: number;
  edgeFinish: string;
  cadFileName?: string;
  estimatedTotal: number;
  type: 'custom-cut' | 'cad-laser';
}

interface PriceCalculatorCADProps {
  accentHex: string;
  onBookCustomOrder: (draft: CalculatorOrderDraft) => void;
}

const EDGE_FINISHES = [
  { id: 'standard', label: 'Straight Saw Cut', ratePerSqFt: 0 },
  { id: 'laser', label: 'Precision Laser Cut', ratePerSqFt: 12 },
  { id: 'flame', label: 'Flame-Polished Edge', ratePerSqFt: 18 },
] as const;

export const PriceCalculatorCAD: React.FC<PriceCalculatorCADProps> = ({
  accentHex,
  onBookCustomOrder,
}) => {
  const [categoryKey, setCategoryKey] = useState<CalcCategoryKey>('acrylic-mirror');
  const [thicknessMm, setThicknessMm] = useState<string>('2mm');
  const [sizePreset, setSizePreset] = useState<'4x6' | '8x4' | 'custom'>('4x6');
  const [customLength, setCustomLength] = useState<string>('4');
  const [customWidth, setCustomWidth] = useState<string>('6');
  const [quantity, setQuantity] = useState<number>(5);
  const [selectedColorName, setSelectedColorName] = useState<string>('Royal Gold');
  const [edgeFinishId, setEdgeFinishId] = useState<'standard' | 'laser' | 'flame'>('laser');

  // CAD file state
  const [cadFile, setCadFile] = useState<{
    name: string;
    sizeLabel: string;
    ext: string;
    previewUrl?: string;
  } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const categoryConfig = useMemo(
    () => CALC_CATEGORIES.find((c) => c.key === categoryKey) ?? CALC_CATEGORIES[0],
    [categoryKey]
  );

  const thicknessSpec = useMemo(
    () => THICKNESS_SPECS.find((t) => t.mm === thicknessMm) ?? THICKNESS_SPECS[0],
    [thicknessMm]
  );

  const activeColor = useMemo(() => {
    const match = categoryConfig.availableColors.find((c) => c.name === selectedColorName);
    return match ?? categoryConfig.availableColors[0];
  }, [categoryConfig, selectedColorName]);

  const handleCategoryChange = (key: CalcCategoryKey) => {
    const nextConfig = CALC_CATEGORIES.find((c) => c.key === key);
    if (!nextConfig) return;
    setCategoryKey(key);
    setSelectedColorName(nextConfig.availableColors[0].name);
    if (key === 'acrylic-mirror') {
      setThicknessMm('2mm');
      setSizePreset('4x6');
      setCustomLength('4');
      setCustomWidth('6');
    } else if (key === 'pvc-sunboard') {
      setThicknessMm('3mm');
      setSizePreset('8x4');
      setCustomLength('8');
      setCustomWidth('4');
    } else {
      setSizePreset(nextConfig.defaultSize);
      if (nextConfig.defaultSize === '8x4') {
        setCustomLength('8');
        setCustomWidth('4');
      } else {
        setCustomLength('4');
        setCustomWidth('6');
      }
    }
  };

  const handleSizePreset = (preset: '4x6' | '8x4' | 'custom') => {
    setSizePreset(preset);
    if (preset === '4x6') {
      setCustomLength('4');
      setCustomWidth('6');
    } else if (preset === '8x4') {
      setCustomLength('8');
      setCustomWidth('4');
    }
  };

  const lengthFt = Math.max(0.5, Math.min(20, parseFloat(customLength) || 0.5));
  const widthFt = Math.max(0.5, Math.min(20, parseFloat(customWidth) || 0.5));
  const areaSqFt = lengthFt * widthFt;

  const edgeFinish =
    EDGE_FINISHES.find((e) => e.id === edgeFinishId) ?? EDGE_FINISHES[0];

  // Pricing calculation anchored to ₹50/sq ft (2mm Gold Mirror) & ₹250/sheet (3mm PVC Sunboard)
  const pricing = useMemo(() => {
    let unitMaterialPrice = 0;

    if (categoryConfig.pricingMode === 'sheet' && categoryConfig.baseSheetPrice3mm) {
      // Scale relative to 3mm 8x4 ft (32 sq ft) = ₹250/sheet
      const t3Multiplier = THICKNESS_SPECS.find((t) => t.mm === '3mm')?.multiplier ?? 1.38;
      const thicknessRatio = thicknessSpec.multiplier / t3Multiplier;
      const areaRatio = areaSqFt / 32;
      unitMaterialPrice = categoryConfig.baseSheetPrice3mm * thicknessRatio * areaRatio;
    } else {
      unitMaterialPrice = categoryConfig.baseRate2mmPerSqFt * thicknessSpec.multiplier * areaSqFt;
    }

    const effectiveEdgeRate = cadFile ? Math.max(edgeFinish.ratePerSqFt, 12) : edgeFinish.ratePerSqFt;
    const unitCuttingFee = effectiveEdgeRate * areaSqFt;
    const unitTotal = unitMaterialPrice + unitCuttingFee;

    const safeQty = Math.max(1, Math.min(5000, quantity));
    const subtotal = unitTotal * safeQty;

    const discountPct = safeQty >= 50 ? 15 : safeQty >= 10 ? 8 : 0;
    const discountAmount = (subtotal * discountPct) / 100;
    const finalTotal = subtotal - discountAmount;

    return {
      unitMaterialPrice,
      unitCuttingFee,
      unitTotal,
      subtotal,
      discountPct,
      discountAmount,
      finalTotal,
      safeQty,
    };
  }, [categoryConfig, thicknessSpec, areaSqFt, edgeFinish, quantity, cadFile]);

  const processFile = (file: File) => {
    const ext = (file.name.split('.').pop() || 'CAD').toUpperCase();
    const kb = file.size / 1024;
    const sizeLabel = kb > 1024 ? `${(kb / 1024).toFixed(2)} MB` : `${Math.max(1, Math.round(kb))} KB`;

    if (file.type === 'image/svg+xml' || file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => {
        setCadFile({
          name: file.name,
          sizeLabel,
          ext,
          previewUrl: typeof reader.result === 'string' ? reader.result : undefined,
        });
      };
      reader.readAsDataURL(file);
    } else {
      setCadFile({ name: file.name, sizeLabel, ext });
    }
    setEdgeFinishId('laser');
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const dimensionsText = `${lengthFt} × ${widthFt} ft (${areaSqFt.toFixed(1)} sq ft/sheet)`;

  const waMessage = [
    `Hello Dinesh Acrylic House, I calculated a custom sheet order:`,
    `• Product: ${categoryConfig.label}`,
    `• Thickness: ${thicknessSpec.label}`,
    `• Color Finish: ${activeColor.name}`,
    `• Sheet Size: ${dimensionsText}`,
    `• Quantity: ${pricing.safeQty} sheets`,
    `• Edge / Cut: ${cadFile ? `CAD Laser Cut (${cadFile.name})` : edgeFinish.label}`,
    pricing.discountPct > 0 ? `• Bulk Discount: ${pricing.discountPct}% applied` : null,
    `• Estimated Total: ${formatINR(pricing.finalTotal)} (excl. GST/freight)`,
    `Please confirm final wholesale quotation and dispatch timeline.`,
  ]
    .filter(Boolean)
    .join('\n');

  // Blueprint visual scaling (fits inside 260×150 box)
  const ratio = lengthFt / widthFt;
  const maxW = 210;
  const maxH = 122;
  const boxW = ratio >= maxW / maxH ? maxW : Math.max(48, maxH * ratio);
  const boxH = ratio >= maxW / maxH ? Math.max(36, maxW / ratio) : maxH;

  return (
    <section
      id="calculator"
      className="relative bg-[#07070b] text-white py-20 sm:py-28 border-t border-white/[0.08] overflow-hidden"
    >
      {/* Subtle ambient accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-[130px] opacity-20 transition-colors duration-700"
        style={{ backgroundColor: activeColor.hex }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p
              className="text-xs font-mono uppercase tracking-[0.18em] mb-3 transition-colors duration-500"
              style={{ color: accentHex }}
            >
              Instant Estimator &amp; CAD Laser Cut Desk
            </p>
            <h2
              className="font-display font-extrabold tracking-[-0.03em] leading-[1.04] text-white text-balance"
              style={{ fontSize: 'clamp(2rem, 3.8vw, 3.35rem)' }}
            >
              Configure Your Custom Cut. Get Instant Wholesale Pricing.
            </h2>
          </div>

          <p className="text-sm text-white/60 max-w-md leading-relaxed">
            Price sheets by exact dimensions, gauge, and bulk volume — and upload your DXF, DWG,
            SVG, AI, CDR, or PDF drawings for precision laser cutting.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left Configuration Controls */}
          <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-white/[0.04] backdrop-blur-xl p-6 sm:p-8 space-y-7">
            {/* 1. Product Category */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                1. Product Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {CALC_CATEGORIES.map((cat) => {
                  const active = cat.key === categoryKey;
                  return (
                    <button
                      key={cat.key}
                      type="button"
                      onClick={() => handleCategoryChange(cat.key)}
                      className={`rounded-xl px-3 py-2.5 text-xs font-medium text-left border transition-all duration-200 cursor-pointer ${
                        active
                          ? 'bg-white text-black border-white font-semibold'
                          : 'bg-white/[0.04] text-white/75 border-white/10 hover:bg-white/[0.09] hover:text-white'
                      }`}
                    >
                      {cat.shortLabel}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] text-white/50">{categoryConfig.note}</p>
            </div>

            {/* 2. Thickness & Edge Finish */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                  2. Thickness Gauge
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {THICKNESS_SPECS.map((t) => {
                    const active = t.mm === thicknessMm;
                    return (
                      <button
                        key={t.mm}
                        type="button"
                        onClick={() => setThicknessMm(t.mm)}
                        className={`rounded-lg py-2 px-2 text-xs font-mono tabular-nums font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'text-black border-transparent font-semibold'
                            : 'bg-white/[0.04] text-white/75 border-white/10 hover:bg-white/[0.09]'
                        }`}
                        style={active ? { backgroundColor: accentHex } : undefined}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                  3. Edge / Cut Finish
                </label>
                <div className="flex flex-col gap-2">
                  {EDGE_FINISHES.map((ef) => {
                    const active = edgeFinishId === ef.id;
                    return (
                      <button
                        key={ef.id}
                        type="button"
                        onClick={() => setEdgeFinishId(ef.id)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs border transition-colors cursor-pointer ${
                          active
                            ? 'bg-white/15 border-white/40 text-white font-semibold'
                            : 'bg-white/[0.03] border-white/10 text-white/70 hover:bg-white/[0.07]'
                        }`}
                      >
                        <span>{ef.label}</span>
                        <span className="font-mono tabular-nums text-white/55">
                          {ef.ratePerSqFt === 0 ? 'Included' : `+₹${ef.ratePerSqFt}/sq ft`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 4. Color Finish Swatches */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                4. Color Finish — <span className="text-white">{activeColor.name}</span>
              </label>
              <div className="flex flex-wrap items-center gap-3">
                {categoryConfig.availableColors.map((sw) => {
                  const active = sw.name === activeColor.name;
                  return (
                    <button
                      key={sw.name}
                      type="button"
                      onClick={() => setSelectedColorName(sw.name)}
                      className={`inline-flex items-center gap-2 rounded-full pl-2 pr-3.5 py-1.5 text-xs border transition-all cursor-pointer ${
                        active
                          ? 'bg-white/15 border-white/60 text-white font-semibold'
                          : 'bg-white/[0.04] border-white/10 text-white/70 hover:border-white/25'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-white/30"
                        style={{
                          backgroundColor: sw.hex,
                          boxShadow: active ? `0 0 12px ${sw.hex}` : 'none',
                        }}
                      />
                      <span>{sw.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Sheet Size & Quantity */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
              <div className="sm:col-span-7">
                <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                  5. Sheet Dimensions (ft)
                </label>
                <div className="flex items-center gap-2 mb-3">
                  {(
                    [
                      { id: '4x6', label: '4 × 6 ft' },
                      { id: '8x4', label: '8 × 4 ft' },
                      { id: 'custom', label: 'Custom Cut' },
                    ] as const
                  ).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => handleSizePreset(p.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                        sizePreset === p.id
                          ? 'bg-white text-black border-white'
                          : 'bg-white/[0.04] text-white/75 border-white/10 hover:bg-white/[0.1]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="block text-[11px] text-white/50 mb-1">Length (ft)</span>
                    <input
                      type="number"
                      min="0.5"
                      max="20"
                      step="0.5"
                      value={customLength}
                      onChange={(e) => {
                        setSizePreset('custom');
                        setCustomLength(e.target.value);
                      }}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm font-mono tabular-nums text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                  <div>
                    <span className="block text-[11px] text-white/50 mb-1">Width (ft)</span>
                    <input
                      type="number"
                      min="0.5"
                      max="20"
                      step="0.5"
                      value={customWidth}
                      onChange={(e) => {
                        setSizePreset('custom');
                        setCustomWidth(e.target.value);
                      }}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm font-mono tabular-nums text-white focus:outline-none focus:border-white/50"
                    />
                  </div>
                </div>
              </div>

              <div className="sm:col-span-5">
                <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-2">
                  6. Quantity (Sheets)
                </label>
                <div className="flex items-center gap-2 mb-2">
                  {[1, 10, 50].map((presetQty) => (
                    <button
                      key={presetQty}
                      type="button"
                      onClick={() => setQuantity(presetQty)}
                      className="rounded-md bg-white/[0.06] hover:bg-white/[0.12] px-2.5 py-1 text-[11px] font-mono tabular-nums text-white/75 cursor-pointer"
                    >
                      {presetQty}
                      {presetQty === 10 ? ' (-8%)' : presetQty === 50 ? ' (-15%)' : ''}
                    </button>
                  ))}
                </div>
                <div className="flex items-center rounded-xl border border-white/15 bg-black/40 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="h-10 w-10 text-lg text-white/80 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    −
                  </button>
                  <input
                    type="number"
                    min="1"
                    max="5000"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
                    className="w-full bg-transparent text-center text-sm font-mono tabular-nums font-semibold text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="h-10 w-10 text-lg text-white/80 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* 7. CAD File Upload for Laser Cutting */}
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-white/55 mb-3">
                7. Upload CAD File for Laser Cutting (Optional)
              </label>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative rounded-xl border border-dashed p-5 text-center transition-all cursor-pointer ${
                  isDragging
                    ? 'border-white bg-white/10'
                    : cadFile
                    ? 'border-emerald-400/50 bg-emerald-500/[0.06]'
                    : 'border-white/20 bg-white/[0.02] hover:border-white/40 hover:bg-white/[0.05]'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".dxf,.dwg,.svg,.ai,.cdr,.pdf,.png,.jpg"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) processFile(f);
                  }}
                />

                {cadFile ? (
                  <div className="flex items-center justify-between gap-4 text-left">
                    <div className="flex items-center gap-3.5 min-w-0">
                      {cadFile.previewUrl ? (
                        <img
                          src={cadFile.previewUrl}
                          alt="CAD preview"
                          className="h-12 w-12 rounded-lg object-contain bg-white p-1 shrink-0"
                        />
                      ) : (
                        <div className="h-12 w-12 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center shrink-0">
                          <FileCode2 className="h-6 w-6" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{cadFile.name}</p>
                        <p className="text-xs font-mono text-emerald-300 mt-0.5 flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>
                            {cadFile.ext} · {cadFile.sizeLabel} · Attached for Laser Cut
                          </span>
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCadFile(null);
                      }}
                      aria-label="Remove CAD file"
                      className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-rose-300 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center gap-2 py-1">
                    <Upload className="h-6 w-6 text-white/60" />
                    <p className="text-sm font-medium text-white">
                      Drop your CAD / vector file here, or <span className="underline">browse</span>
                    </p>
                    <p className="text-xs font-mono text-white/45">
                      Supports DXF, DWG, SVG, AI, CDR, PDF (auto-enables laser-cut quote)
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Sticky Estimate Summary & Blueprint Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl border border-white/15 bg-[#0f1017] p-6 sm:p-8 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between gap-2 pb-5 border-b border-white/10">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/50">
                  Live Cut Blueprint
                </p>
                <p className="font-display text-lg font-bold text-white mt-0.5">
                  {categoryConfig.label}
                </p>
              </div>
              <span
                className="font-mono text-xs font-bold px-2.5 py-1 rounded-md text-black tabular-nums"
                style={{ backgroundColor: accentHex }}
              >
                {thicknessSpec.label}
              </span>
            </div>

            {/* Scaled Cut Blueprint Visualization */}
            <div className="my-6 h-[176px] rounded-xl border border-white/10 bg-[#08090d] flex items-center justify-center relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-[0.16]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)',
                  backgroundSize: '18px 18px',
                }}
              />

              <div
                className="relative rounded-[4px] border-2 transition-all duration-300 flex items-center justify-center"
                style={{
                  width: `${boxW}px`,
                  height: `${boxH}px`,
                  borderColor: activeColor.hex,
                  backgroundColor: `${activeColor.hex}26`,
                  boxShadow: `0 0 28px ${activeColor.hex}35`,
                }}
              >
                {cadFile?.previewUrl ? (
                  <img
                    src={cadFile.previewUrl}
                    alt="Uploaded CAD overlay"
                    className="max-w-[75%] max-h-[75%] object-contain opacity-90"
                  />
                ) : (
                  <div className="text-center px-2">
                    <p className="text-xs font-mono tabular-nums font-bold text-white">
                      {lengthFt} × {widthFt} ft
                    </p>
                    <p className="text-[10px] font-mono tabular-nums text-white/65">
                      {areaSqFt.toFixed(1)} sq ft
                    </p>
                  </div>
                )}
              </div>

              <span className="absolute bottom-2.5 right-3 text-[10px] font-mono text-white/45">
                {cadFile ? `CAD: ${cadFile.ext}` : edgeFinish.label}
              </span>
            </div>

            {/* Cost Breakdown */}
            <dl className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-white/60">Material ({pricing.safeQty} × {thicknessSpec.label})</dt>
                <dd className="font-mono tabular-nums text-white">
                  {formatINR(pricing.unitMaterialPrice * pricing.safeQty)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-white/60">
                  {cadFile ? 'CAD Laser Cutting' : edgeFinish.label}
                </dt>
                <dd className="font-mono tabular-nums text-white">
                  {pricing.unitCuttingFee === 0
                    ? '₹0'
                    : formatINR(pricing.unitCuttingFee * pricing.safeQty)}
                </dd>
              </div>
              {pricing.discountPct > 0 && (
                <div className="flex items-center justify-between gap-2 text-emerald-400">
                  <dt>Bulk Discount ({pricing.discountPct}% off · {pricing.safeQty}+ sheets)</dt>
                  <dd className="font-mono tabular-nums">
                    −{formatINR(pricing.discountAmount)}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-2 text-xs text-white/45 pt-1">
                <dt>Per-sheet rate</dt>
                <dd className="font-mono tabular-nums">
                  {formatINR(pricing.finalTotal / pricing.safeQty)} / sheet
                </dd>
              </div>
            </dl>

            {/* Grand Total */}
            <div className="mt-5 pt-5 border-t border-white/12 flex items-baseline justify-between gap-3">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-white/55">
                  Estimated Total
                </p>
                <p className="text-[11px] text-white/45">Excl. GST &amp; freight · Final quote confirmed</p>
              </div>
              <p
                className="font-display text-3xl sm:text-4xl font-extrabold font-mono tabular-nums"
                style={{ color: accentHex }}
              >
                {formatINR(pricing.finalTotal)}
              </p>
            </div>

            {/* Bulk Discount Nudge */}
            {pricing.discountPct === 0 && (
              <p className="mt-3 text-xs text-white/60">
                Add <strong className="text-white">{10 - pricing.safeQty} more sheets</strong> to
                unlock <strong className="text-emerald-400">8% bulk discount</strong> (15% at 50+).
              </p>
            )}

            {/* Dual Booking & WhatsApp CTAs */}
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onBookCustomOrder({
                    productLabel: categoryConfig.label,
                    thickness: thicknessSpec.label,
                    colorName: activeColor.name,
                    dimensionsText,
                    quantity: pricing.safeQty,
                    edgeFinish: cadFile ? `CAD Laser Cut (${cadFile.ext})` : edgeFinish.label,
                    cadFileName: cadFile?.name,
                    estimatedTotal: Math.round(pricing.finalTotal),
                    type: cadFile ? 'cad-laser' : 'custom-cut',
                  })
                }
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 px-5 text-sm font-bold text-[#09090c] transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                style={{
                  backgroundColor: accentHex,
                  boxShadow: `0 12px 30px -8px ${accentHex}70`,
                }}
              >
                <Scissors className="h-4 w-4" />
                <span>Book Custom Cut Order</span>
              </button>

              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-3.5 px-5 text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Exact Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
