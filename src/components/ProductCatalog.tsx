import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ImagePlus, MessageCircle, ArrowUpRight } from 'lucide-react';
import {
  buildWhatsAppUrl,
  PRODUCT_CATEGORIES,
  ProductCategoryFilter,
  ProductImageSlot,
  ProductItem,
  PRODUCTS,
} from '../data/catalog';
import { MaterialPreview } from './MaterialPreview';

interface ProductCatalogProps {
  images: Record<ProductImageSlot, string>;
  adminMode: boolean;
  onQuickQuote: (product: ProductItem) => void;
  onOpenPhotoSwitcher: (slot?: ProductImageSlot) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  images,
  adminMode,
  onQuickQuote,
  onOpenPhotoSwitcher,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategoryFilter>('All');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'All') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="products"
      className="relative bg-[#f7f7f9] text-[#0c0d10] py-20 sm:py-28 transition-colors"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8">
        {/* Dramatic Contrast Light Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-[0.18em] text-slate-500 mb-3">
              Wholesale Sheet Catalog
            </p>
            <h2
              className="font-display font-extrabold uppercase tracking-[-0.035em] leading-[0.98] text-[#09090c] text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4.6vw, 4rem)' }}
            >
              Built to Sell. Ready to Ship.
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-slate-600 max-w-md leading-relaxed">
            Direct wholesale inventory stocked in 4×6 ft and 8×4 ft standard sheets across New Delhi
            &amp; Neemrana. Custom sizing &amp; CAD laser cutting available on every order.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 mb-10 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs sm:text-[13px] font-medium transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-[#09090c] text-white border-[#09090c] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            const customImg = images[product.imageSlot];
            const waUrl = buildWhatsAppUrl(
              `Hello Dinesh Acrylic House, I would like to order / get wholesale rates for:\n• Product: ${product.name}\n• Category: ${product.category}\n• Listed Rate: ${product.priceText}\nPlease share stock availability and dispatch details.`
            );

            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col bg-white rounded-2xl border border-slate-200/90 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-20px_rgba(15,23,42,0.18)]"
              >
                {/* Media Frame with Hover Zoom & Glossy Light Sweep */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                    <MaterialPreview
                      variant={product.visualVariant}
                      customImageUrl={customImg}
                      alt={product.name}
                    />
                  </div>

                  {/* Glossy diagonal light sweep overlay */}
                  <div
                    aria-hidden="true"
                    className="light-sweep-bar pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent"
                  />

                  {/* Subtle top-left quality label (plain clean text scrim) */}
                  <div className="absolute top-3 left-3 bg-[#09090c]/75 backdrop-blur-md text-white text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-md">
                    {product.badge}
                  </div>

                  {/* Image Slot Label / Admin Quick-Replace Button */}
                  {adminMode ? (
                    <button
                      type="button"
                      onClick={() => onOpenPhotoSwitcher(product.imageSlot)}
                      className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-md bg-amber-400 text-black text-[11px] font-mono font-semibold px-2.5 py-1 shadow-md hover:bg-amber-300 transition-colors cursor-pointer"
                    >
                      <ImagePlus className="h-3.5 w-3.5" />
                      <span>{product.imageSlot}</span>
                    </button>
                  ) : (
                    <span className="absolute bottom-2.5 right-2.5 bg-black/55 backdrop-blur-sm text-white/85 text-[10px] font-mono px-2 py-0.5 rounded">
                      {product.imageSlot}
                    </span>
                  )}
                </div>

                {/* Product Body */}
                <div className="flex flex-col flex-1 p-5">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                    {product.category}
                  </p>

                  <h3 className="mt-1.5 font-display text-[17px] font-bold text-slate-950 leading-snug">
                    {product.name}
                  </h3>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-lg font-extrabold font-mono tabular-nums text-slate-950">
                      {product.priceText}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">{product.priceNote}</p>

                  {/* Clean Spec Rows */}
                  <dl className="mt-4 pt-3.5 border-t border-slate-100 space-y-1.5 text-xs flex-1">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="flex items-center justify-between gap-2">
                        <dt className="text-slate-500">{spec.label}</dt>
                        <dd className="font-medium text-slate-900 text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>

                  {/* Actions */}
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onQuickQuote(product)}
                      className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#09090c] text-white text-xs font-semibold py-2.5 px-3 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Quick Quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-xl border border-emerald-600/25 bg-emerald-50 text-emerald-800 text-xs font-semibold py-2.5 px-3 hover:bg-emerald-100 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
