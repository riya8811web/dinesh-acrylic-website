import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ImagePlus, RotateCcw, X } from 'lucide-react';
import { PRODUCT_IMAGES, ProductImageSlot } from '../data/catalog';

interface AdminPhotoSwitcherProps {
  isOpen: boolean;
  images: Record<ProductImageSlot, string>;
  highlightedSlot?: ProductImageSlot;
  onUploadImage: (slot: ProductImageSlot, dataUrl: string) => void;
  onResetAll: () => void;
  onClose: () => void;
}

const SLOT_DESCRIPTIONS: Record<ProductImageSlot, string> = {
  'gold-mirror.jpg': 'Acrylic Golden Mirror Sheets (+ Hero Stage)',
  'clear-cast-acrylic.jpg': 'Crystal Clear Cast Acrylic (+ Hero Stage)',
  'multicolor-acrylic.jpg': 'Multi-Color Cast Acrylic (+ Hero Stage)',
  'pvc-sunboard.jpg': '8 Feet PVC Sunboard Sheet',
  'polycarbonate-sheet.jpg': 'Polycarbonate Sheets (+ Hero Stage)',
  'light-diffuser.jpg': 'Light Diffuser Sheets',
  'eva-sheets.jpg': 'EVA Foam Sheets',
  'pvc-sheet.jpg': 'PVC Rigid & Flexible Sheets',
};

export const AdminPhotoSwitcher: React.FC<AdminPhotoSwitcherProps> = ({
  isOpen,
  images,
  highlightedSlot,
  onUploadImage,
  onResetAll,
  onClose,
}) => {
  const slots = Object.keys(PRODUCT_IMAGES) as ProductImageSlot[];

  const handleFilePick = (slot: ProductImageSlot, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadImage(slot, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Photo Switcher"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0f15] text-white shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0e0f15]/95 backdrop-blur-md px-6 py-4">
              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Admin Photo Switcher
                </h3>
                <p className="text-xs text-white/55">
                  Upload custom photos to preview directly in the 3D hero stage and product catalog.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset Defaults</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close photo switcher"
                  className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {slots.map((slot) => {
                const currentUrl = images[slot];
                const isHighlighted = highlightedSlot === slot;
                return (
                  <div
                    key={slot}
                    className={`rounded-xl border p-3.5 flex items-center gap-3.5 transition-colors ${
                      isHighlighted
                        ? 'border-amber-400 bg-amber-400/10'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="h-16 w-20 rounded-lg overflow-hidden bg-black/50 border border-white/10 shrink-0 flex items-center justify-center">
                      {currentUrl ? (
                        <img
                          src={currentUrl}
                          alt={slot}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="text-[9px] font-mono text-white/40 text-center px-1">
                          Studio Shader
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-mono font-semibold text-amber-300 truncate">
                        {slot}
                      </p>
                      <p className="text-[11px] text-white/60 truncate mt-0.5">
                        {SLOT_DESCRIPTIONS[slot]}
                      </p>

                      <label className="mt-2 inline-flex items-center gap-1.5 rounded-md bg-white/10 hover:bg-white/20 px-2.5 py-1 text-[11px] font-medium text-white cursor-pointer transition-colors">
                        <ImagePlus className="h-3.5 w-3.5" />
                        <span>{currentUrl ? 'Replace Photo' : 'Upload Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleFilePick(slot, e.target.files?.[0])}
                        />
                      </label>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
