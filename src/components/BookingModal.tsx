import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  formatINR,
  SavedBooking,
} from '../data/catalog';

export interface QuotePrefill {
  productLabel: string;
  thickness: string;
  colorName: string;
  dimensionsText: string;
  quantity: number;
  edgeFinish?: string;
  cadFileName?: string;
  estimatedTotal: number;
  type: 'custom-cut' | 'quote' | 'cad-laser';
}

interface BookingModalProps {
  isOpen: boolean;
  mode: 'form' | 'history';
  accentHex: string;
  prefill: QuotePrefill | null;
  bookings: SavedBooking[];
  onClose: () => void;
  onSwitchMode: (mode: 'form' | 'history') => void;
  onSaveBooking: (booking: SavedBooking) => void;
  onDeleteBooking: (id: string) => void;
}

const TIME_SLOTS = [
  '10:00 AM – 12:30 PM',
  '12:30 PM – 3:30 PM',
  '3:30 PM – 6:30 PM',
];

function getNextBusinessDay(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  if (d.getDay() === 0) d.setDate(d.getDate() + 1); // Skip Sunday (Closed)
  return d.toISOString().split('T')[0];
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  mode,
  accentHex,
  prefill,
  bookings,
  onClose,
  onSwitchMode,
  onSaveBooking,
  onDeleteBooking,
}) => {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [branch, setBranch] = useState<'delhi' | 'neemrana'>('delhi');
  const [pickupDate, setPickupDate] = useState(getNextBusinessDay());
  const [pickupSlot, setPickupSlot] = useState(TIME_SLOTS[0]);
  const [notes, setNotes] = useState('');
  const [attachedCadName, setAttachedCadName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(null);

  useEffect(() => {
    if (isOpen) {
      setConfirmed(null);
      setErrorMsg('');
      setAttachedCadName(prefill?.cadFileName ?? '');
    }
  }, [isOpen, prefill]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[^\d+]/g, '');
    if (customerName.trim().length < 2) {
      setErrorMsg('Please enter your full name or company name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    const chosenDate = new Date(pickupDate + 'T00:00:00');
    if (chosenDate.getDay() === 0) {
      setErrorMsg('Both branches are closed on Sundays. Please pick Monday – Saturday.');
      return;
    }

    const id = `DAH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: SavedBooking = {
      id,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      type: prefill?.type ?? (attachedCadName ? 'cad-laser' : 'quote'),
      customerName: customerName.trim(),
      phone: cleanedPhone,
      email: email.trim(),
      branch,
      pickupDate,
      pickupSlot,
      productLabel: prefill?.productLabel ?? 'General Wholesale Sheet Inquiry',
      thickness: prefill?.thickness ?? 'To be confirmed',
      colorName: prefill?.colorName ?? 'Standard',
      dimensionsText: prefill?.dimensionsText ?? '4 × 6 ft / Custom',
      quantity: prefill?.quantity ?? 1,
      edgeFinish: prefill?.edgeFinish,
      cadFileName: attachedCadName || undefined,
      estimatedTotal: prefill?.estimatedTotal ?? 0,
      notes: notes.trim() || undefined,
    };

    onSaveBooking(newBooking);
    setConfirmed(newBooking);
    setErrorMsg('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Instant Quote and Custom Cut Booking"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e0f15] text-white shadow-2xl"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0e0f15]/95 backdrop-blur-md px-6 py-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSwitchMode('form')}
                  className={`text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    mode === 'form'
                      ? 'bg-white text-black'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  Book / Quote
                </button>
                <button
                  type="button"
                  onClick={() => onSwitchMode('history')}
                  className={`text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                    mode === 'history'
                      ? 'bg-white text-black'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  My Bookings ({bookings.length})
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="rounded-lg p-2 text-white/60 hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              {mode === 'history' ? (
                bookings.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="font-display text-lg font-bold text-white">No bookings yet</p>
                    <p className="mt-1.5 text-sm text-white/55">
                      Submit a custom-cut quote or pickup booking to track it here.
                    </p>
                    <button
                      type="button"
                      onClick={() => onSwitchMode('form')}
                      className="mt-5 rounded-full px-5 py-2.5 text-xs font-semibold text-black cursor-pointer"
                      style={{ backgroundColor: accentHex }}
                    >
                      Create First Booking
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((b) => (
                      <div
                        key={b.id}
                        className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-mono text-xs font-semibold" style={{ color: accentHex }}>
                              {b.id} · {b.createdAt}
                            </p>
                            <p className="font-display text-base font-bold text-white mt-0.5">
                              {b.productLabel} ({b.thickness})
                            </p>
                            <p className="text-xs text-white/60 mt-1">
                              {b.colorName} · {b.dimensionsText} · Qty {b.quantity}
                              {b.cadFileName ? ` · CAD: ${b.cadFileName}` : ''}
                            </p>
                            <p className="text-xs text-white/55 mt-1">
                              Branch: {b.branch === 'delhi' ? 'New Delhi (Paharganj)' : 'Rajasthan (Neemrana)'}{' '}
                              · Slot: {b.pickupDate} ({b.pickupSlot})
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteBooking(b.id)}
                            aria-label="Remove booking"
                            className="p-2 text-white/40 hover:text-rose-400 transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                          <span className="font-mono tabular-nums text-white font-semibold">
                            {b.estimatedTotal > 0 ? formatINR(b.estimatedTotal) : 'Wholesale Quote Requested'}
                          </span>
                          <a
                            href={buildWhatsAppUrl(
                              `Hello Dinesh Acrylic House, following up on Booking ID ${b.id}:\n• ${b.productLabel} (${b.thickness}), Qty ${b.quantity}\n• Branch: ${b.branch === 'delhi' ? 'Paharganj, Delhi' : 'RIICO Neemrana'}\n• Preferred Slot: ${b.pickupDate} ${b.pickupSlot}`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>Send on WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : confirmed ? (
                <div className="py-6 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                    Booking Confirmed
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    Reference ID: {confirmed.id}
                  </h3>
                  <p className="mt-2 text-sm text-white/65 max-w-md mx-auto">
                    Saved for <strong>{confirmed.customerName}</strong>. Send the pre-filled summary
                    directly to our WhatsApp sales desk to lock in stock and dispatch timing.
                  </p>

                  <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-left text-xs space-y-2 max-w-md mx-auto">
                    <div className="flex justify-between">
                      <span className="text-white/55">Product</span>
                      <span className="text-white font-semibold">{confirmed.productLabel}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/55">Branch</span>
                      <span className="text-white">
                        {confirmed.branch === 'delhi' ? 'Paharganj, New Delhi' : 'RIICO Neemrana'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-white/55">Slot</span>
                      <span className="text-white font-mono">
                        {confirmed.pickupDate} · {confirmed.pickupSlot}
                      </span>
                    </div>
                    {confirmed.cadFileName && (
                      <div className="flex justify-between">
                        <span className="text-white/55">CAD File</span>
                        <span className="text-emerald-300 font-mono truncate max-w-[200px]">
                          {confirmed.cadFileName}
                        </span>
                      </div>
                    )}
                    {confirmed.estimatedTotal > 0 && (
                      <div className="flex justify-between pt-2 border-t border-white/10">
                        <span className="text-white/55">Estimate</span>
                        <span className="font-mono font-bold text-white">
                          {formatINR(confirmed.estimatedTotal)}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello Dinesh Acrylic House, I booked an order!\n• Booking ID: ${confirmed.id}\n• Name: ${confirmed.customerName}\n• Phone: ${confirmed.phone}\n• Product: ${confirmed.productLabel} (${confirmed.thickness})\n• Finish: ${confirmed.colorName}\n• Size: ${confirmed.dimensionsText}\n• Quantity: ${confirmed.quantity}\n${confirmed.cadFileName ? `• CAD File: ${confirmed.cadFileName}\n` : ''}• Branch: ${confirmed.branch === 'delhi' ? 'New Delhi (Paharganj)' : 'Rajasthan (Neemrana)'}\n• Preferred Slot: ${confirmed.pickupDate} (${confirmed.pickupSlot})\n${confirmed.estimatedTotal > 0 ? `• Est. Total: ${formatINR(confirmed.estimatedTotal)}` : ''}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-6 py-3 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Confirm on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Prefill Summary Strip */}
                  {prefill && (
                    <div className="rounded-xl border border-white/12 bg-white/[0.04] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-white/50">Selected Specification</p>
                        <p className="text-sm font-bold text-white mt-0.5">
                          {prefill.productLabel} · {prefill.thickness} · {prefill.colorName}
                        </p>
                        <p className="text-xs text-white/60 mt-0.5">
                          {prefill.dimensionsText} · Qty {prefill.quantity}
                          {prefill.cadFileName ? ` · CAD: ${prefill.cadFileName}` : ''}
                        </p>
                      </div>
                      {prefill.estimatedTotal > 0 && (
                        <span
                          className="font-mono text-lg font-extrabold tabular-nums"
                          style={{ color: accentHex }}
                        >
                          {formatINR(prefill.estimatedTotal)}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5">
                        Full Name / Company *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Rajesh Sharma / Studio Signs"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5">
                        Phone / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5">
                        Email (for GST Invoice)
                      </label>
                      <input
                        type="email"
                        placeholder="orders@yourcompany.in"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5">
                        Select Branch Hub
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {BUSINESS_INFO.branches.map((b) => {
                          const active = branch === b.id;
                          return (
                            <button
                              key={b.id}
                              type="button"
                              onClick={() => setBranch(b.id)}
                              className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs font-semibold border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-white text-black border-white'
                                  : 'bg-white/[0.04] text-white/75 border-white/15 hover:bg-white/[0.1]'
                              }`}
                            >
                              <MapPin className="h-3.5 w-3.5 shrink-0" />
                              <span className="truncate">{b.id === 'delhi' ? 'Delhi Hub' : 'Neemrana'}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Pickup / Dispatch Booking Date & Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          Preferred Pickup / Dispatch Date
                        </span>
                      </label>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm font-mono text-white focus:outline-none focus:border-white/50"
                      />
                      <p className="text-[11px] text-white/40 mt-1">Open Mon–Sat, 10 AM – 7 PM (Sun Closed)</p>
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-white/60 mb-1.5">
                        Preferred Time Slot
                      </label>
                      <select
                        value={pickupSlot}
                        onChange={(e) => setPickupSlot(e.target.value)}
                        className="w-full rounded-xl border border-white/15 bg-[#12131b] px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-white/50"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Optional CAD Attachment */}
                  <div>
                    <label className="block text-xs font-mono text-white/60 mb-1.5">
                      Attach CAD Drawing (Optional)
                    </label>
                    <label className="flex items-center justify-between rounded-xl border border-dashed border-white/20 bg-white/[0.02] hover:bg-white/[0.05] px-4 py-3 text-xs text-white/75 cursor-pointer transition-colors">
                      <span className="inline-flex items-center gap-2 truncate">
                        <Upload className="h-4 w-4 shrink-0" />
                        <span>
                          {attachedCadName
                            ? `Attached: ${attachedCadName}`
                            : 'Upload DXF, DWG, SVG, AI, CDR, or PDF'}
                        </span>
                      </span>
                      <input
                        type="file"
                        accept=".dxf,.dwg,.svg,.ai,.cdr,.pdf,.png,.jpg"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) setAttachedCadName(f.name);
                        }}
                      />
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-white/60 mb-1.5">
                      Cut Instructions / Transport Notes
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Specify custom cut sizes, protective film requirement, or courier city..."
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/50"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs font-medium text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3 py-2">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-white/80 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl px-6 py-3 text-sm font-bold text-[#09090c] transition-transform hover:scale-[1.02] cursor-pointer"
                      style={{ backgroundColor: accentHex }}
                    >
                      Confirm Booking &amp; Get ID
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
