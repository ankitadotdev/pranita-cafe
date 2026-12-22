"use client";

import { useEffect, useRef, useState } from "react";
import { X, CheckCircle2, Calendar, Users, Clock } from "lucide-react";

interface ReservationDialogProps {
  open: boolean;
  defaultDate: string;
  onClose: () => void;
}

const TIME_SLOTS = [
  "09:00 AM",
  "10:30 AM",
  "12:00 PM",
  "01:30 PM",
  "03:00 PM",
  "04:30 PM",
];

const SEATING_OPTIONS = [
  "Velvet Booth",
  "Marble Bar",
  "Courtyard Garden",
];

export function ReservationDialog({
  open,
  defaultDate,
  onClose,
}: ReservationDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const selectedDate = date || defaultDate;
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [guests, setGuests] = useState("2 Guests");
  const [seating, setSeating] = useState(SEATING_OPTIONS[0]);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Progressive enhancement fallback for light dismiss where `closedby` is unsupported
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onPointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleNativeClose = () => {
    if (dialogRef.current) {
      dialogRef.current.returnValue = "";
    }
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="reservation-dialog-title"
      onClose={handleNativeClose}
      className="reservation-dialog w-[calc(100%-1.25rem)] sm:w-[calc(100%-2rem)] max-w-xl rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#d4b483]/35 bg-[#141115] p-5 sm:p-9 text-[#f5efe6]">
        {/* Top Burgundy Accent Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-48 w-80 -translate-x-1/2 rounded-full bg-[#6b0f24]/45 blur-[70px]"
        />

        <div className="relative flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-[#d4b483]">
              <span className="h-[1px] w-4 bg-[#d4b483]/70" />
              Pranita Cafe Concierge
            </span>
            <h1
              id="reservation-dialog-title"
              className="mt-1.5 font-serif text-3xl font-medium text-[#f5efe6] sm:text-4xl"
            >
              Reserve a Table
            </h1>
          </div>

          <button
            type="button"
            aria-label="Close reservation dialog"
            onClick={() => dialogRef.current?.close()}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#a89ba0] transition-colors hover:border-[#d4b483]/50 hover:text-[#f5efe6] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="relative mt-8 rounded-2xl border border-[#d4b483]/30 bg-[#0b0a0c]/80 p-7 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#d4b483]" />
            <h2 className="mt-4 font-serif text-3xl font-medium text-[#f5efe6]">
              Your Table Awaits, {name || "Guest"}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#a89ba0]">
              We have registered your request for{" "}
              <span className="text-[#f5efe6]">{guests}</span> on{" "}
              <span className="text-[#f5efe6]">{selectedDate}</span> at{" "}
              <span className="text-[#f5efe6]">{timeSlot}</span> ({seating}). A
              confirmation note will be sent to{" "}
              <span className="text-[#d4b483]">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="mt-7 inline-flex items-center justify-center rounded-full border border-[#d4b483]/50 bg-[#6b0f24] px-8 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5efe6] transition-colors hover:bg-[#8c1834] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="relative mt-6 space-y-5">
            {/* Date & Guests */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                  <Calendar className="h-3.5 w-3.5 text-[#d4b483]" />
                  Date
                </span>
                <input
                  type="date"
                  required
                  value={selectedDate}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0b0a0c] px-4 py-2.5 text-sm text-[#f5efe6] outline-none transition-colors focus:border-[#d4b483]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                  <Users className="h-3.5 w-3.5 text-[#d4b483]" />
                  Party Size
                </span>
                <select
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0b0a0c] px-4 py-2.5 text-sm text-[#f5efe6] outline-none transition-colors focus:border-[#d4b483]"
                >
                  {[
                    "1 Guest",
                    "2 Guests",
                    "3 Guests",
                    "4 Guests",
                    "5 Guests",
                    "6+ Private Salon",
                  ].map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Time Slots */}
            <div>
              <span className="mb-2 flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                <Clock className="h-3.5 w-3.5 text-[#d4b483]" />
                Preferred Time
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setTimeSlot(slot)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                      timeSlot === slot
                        ? "border-[#d4b483] bg-[#6b0f24] text-[#f5efe6]"
                        : "border-white/10 bg-[#0b0a0c] text-[#a89ba0] hover:border-white/30 hover:text-[#f5efe6]"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Seating Preference */}
            <div>
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                Seating Preference
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {SEATING_OPTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSeating(option)}
                    className={`rounded-xl border px-3 py-2 text-xs font-medium transition-all cursor-pointer ${
                      seating === option
                        ? "border-[#d4b483] bg-[#6b0f24]/80 text-[#f5efe6]"
                        : "border-white/10 bg-[#0b0a0c] text-[#a89ba0] hover:border-white/30 hover:text-[#f5efe6]"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Contact Details */}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                  Full Name
                </span>
                <input
                  type="text"
                  required
                  autoFocus
                  placeholder="Ananya Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0b0a0c] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#a89ba0]/45 outline-none transition-colors focus:border-[#d4b483]"
                />
              </label>

              <label className="block">
                <span className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                  Phone Number
                </span>
                <input
                  type="tel"
                  required
                  placeholder="+91 98200 00000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-[#0b0a0c] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#a89ba0]/45 outline-none transition-colors focus:border-[#d4b483]"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                Email Address
              </span>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#0b0a0c] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#a89ba0]/45 outline-none transition-colors focus:border-[#d4b483]"
              />
            </label>

            <label className="block">
              <span className="mb-1.5 block text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                Special Occasion or Dietary Notes (Optional)
              </span>
              <textarea
                rows={2}
                placeholder="Anniversary brunch, gluten-free preference..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full resize-none rounded-xl border border-white/15 bg-[#0b0a0c] px-4 py-2.5 text-sm text-[#f5efe6] placeholder:text-[#a89ba0]/45 outline-none transition-colors focus:border-[#d4b483]"
              />
            </label>

            <button
              type="submit"
              className="w-full rounded-full border border-[#d4b483]/50 bg-[#6b0f24] py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#f5efe6] shadow-[0_12px_32px_rgba(107,15,36,0.55)] transition-all duration-300 hover:bg-[#8c1834] hover:border-[#d4b483] cursor-pointer"
            >
              Confirm Table Request
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
