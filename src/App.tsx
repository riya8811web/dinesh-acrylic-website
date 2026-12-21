import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  HERO_FINISHES,
  HeroFinish,
  PRODUCT_IMAGES,
  ProductImageSlot,
  ProductItem,
  SavedBooking,
} from './data/catalog';
import { Navbar } from './components/Navbar';
import { Hero3DStage } from './components/Hero3DStage';
import { EngineeringBento } from './components/EngineeringBento';
import { ProductCatalog } from './components/ProductCatalog';
import { CalculatorOrderDraft, PriceCalculatorCAD } from './components/PriceCalculatorCAD';
import { BookingModal, QuotePrefill } from './components/BookingModal';
import { AdminPhotoSwitcher } from './components/AdminPhotoSwitcher';
import { BranchesFooter } from './components/BranchesFooter';

const STORAGE_IMAGES_KEY = 'dah_custom_product_images_v1';
const STORAGE_BOOKINGS_KEY = 'dah_bookings_v1';

export default function App() {
  const [activeFinishIndex, setActiveFinishIndex] = useState(0);
  const [images, setImages] = useState<Record<ProductImageSlot, string>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_IMAGES_KEY);
      if (saved) return { ...PRODUCT_IMAGES, ...JSON.parse(saved) };
    } catch {
      // ignore storage errors
    }
    return { ...PRODUCT_IMAGES };
  });

  const [bookings, setBookings] = useState<SavedBooking[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BOOKINGS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingMode, setBookingMode] = useState<'form' | 'history'>('form');
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);

  const [adminMode, setAdminMode] = useState(false);
  const [photoSwitcherOpen, setPhotoSwitcherOpen] = useState(false);
  const [highlightedSlot, setHighlightedSlot] = useState<ProductImageSlot | undefined>(undefined);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_IMAGES_KEY, JSON.stringify(images));
    } catch {
      // ignore quota limits for very large data URLs
    }
  }, [images]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // ignore storage errors
    }
  }, [bookings]);

  const activeFinish = HERO_FINISHES[activeFinishIndex];

  const openQuoteWithPrefill = (prefill: QuotePrefill | null) => {
    setQuotePrefill(prefill);
    setBookingMode('form');
    setBookingOpen(true);
  };

  const handleOrderHeroFinish = (finish: HeroFinish) => {
    openQuoteWithPrefill({
      productLabel: finish.name,
      thickness: finish.thickness,
      colorName: finish.shortName,
      dimensionsText: '4 × 6 ft / Custom Size',
      quantity: 1,
      estimatedTotal: finish.id === 'gold-mirror' ? 1200 : 0,
      type: 'quote',
    });
  };

  const handleQuickQuoteProduct = (product: ProductItem) => {
    openQuoteWithPrefill({
      productLabel: product.name,
      thickness: product.defaultThickness,
      colorName: product.category,
      dimensionsText:
        product.id === 'pvc-sunboard-8ft' ? '8 × 4 ft Standard Sheet' : '4 × 6 ft / Custom Cut',
      quantity: 1,
      estimatedTotal:
        product.id === 'acrylic-gold-mirror'
          ? 1200
          : product.id === 'pvc-sunboard-8ft'
          ? 250
          : 0,
      type: 'quote',
    });
  };

  const handleBookFromCalculator = (draft: CalculatorOrderDraft) => {
    openQuoteWithPrefill(draft);
  };

  const handleSaveBooking = (booking: SavedBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleDeleteBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  const handleUploadImage = (slot: ProductImageSlot, dataUrl: string) => {
    setImages((prev) => ({ ...prev, [slot]: dataUrl }));
  };

  const handleResetImages = () => {
    setImages({ ...PRODUCT_IMAGES });
    try {
      localStorage.removeItem(STORAGE_IMAGES_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#060608] text-white selection:bg-amber-400/30 selection:text-amber-100">
        <Navbar
          accentHex={activeFinish.accentHex}
          bookingCount={bookings.length}
          onOpenQuote={() => openQuoteWithPrefill(null)}
          onOpenBookings={() => {
            setBookingMode('history');
            setBookingOpen(true);
          }}
        />

        <main>
          <Hero3DStage
            activeFinishIndex={activeFinishIndex}
            onSelectFinish={setActiveFinishIndex}
            images={images}
            onOrderFinish={handleOrderHeroFinish}
          />

          <EngineeringBento accentHex={activeFinish.accentHex} />

          <ProductCatalog
            images={images}
            adminMode={adminMode}
            onQuickQuote={handleQuickQuoteProduct}
            onOpenPhotoSwitcher={(slot) => {
              setHighlightedSlot(slot);
              setPhotoSwitcherOpen(true);
            }}
          />

          <PriceCalculatorCAD
            accentHex={activeFinish.accentHex}
            onBookCustomOrder={handleBookFromCalculator}
          />
        </main>

        <BranchesFooter
          accentHex={activeFinish.accentHex}
          adminMode={adminMode}
          onToggleAdminMode={() => setAdminMode((prev) => !prev)}
          onOpenPhotoSwitcher={() => {
            setHighlightedSlot(undefined);
            setPhotoSwitcherOpen(true);
          }}
          onOpenQuote={() => openQuoteWithPrefill(null)}
          onOpenBookings={() => {
            setBookingMode('history');
            setBookingOpen(true);
          }}
          bookingCount={bookings.length}
        />

        <BookingModal
          isOpen={bookingOpen}
          mode={bookingMode}
          accentHex={activeFinish.accentHex}
          prefill={quotePrefill}
          bookings={bookings}
          onClose={() => setBookingOpen(false)}
          onSwitchMode={setBookingMode}
          onSaveBooking={handleSaveBooking}
          onDeleteBooking={handleDeleteBooking}
        />

        <AdminPhotoSwitcher
          isOpen={photoSwitcherOpen}
          images={images}
          highlightedSlot={highlightedSlot}
          onUploadImage={handleUploadImage}
          onResetAll={handleResetImages}
          onClose={() => setPhotoSwitcherOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
