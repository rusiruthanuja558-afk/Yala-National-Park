import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { PARK_BLOCKS, SAFARI_EXPERIENCES } from '../data/parkData';
import { SafariInquiry } from '../types/yala';
import { formatInquirySummary, validateSafariInquiry } from '../utils/yalaLogic';

interface SafariInquiryModalProps {
  open: boolean;
  defaultSafariType?: string;
  onClose: () => void;
}

const STORAGE_KEY = 'yala_safari_inquiries_v1';

export function SafariInquiryModal({
  open,
  defaultSafariType = 'Morning Safari',
  onClose,
}: SafariInquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [safariType, setSafariType] = useState(defaultSafariType);
  const [preferredDate, setPreferredDate] = useState('');
  const [guests, setGuests] = useState(2);
  const [blockPreference, setBlockPreference] = useState('Block I (Palatupana / Katagamuwa)');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedInquiries, setSavedInquiries] = useState<SafariInquiry[]>([]);
  const [justSubmitted, setJustSubmitted] = useState<SafariInquiry | null>(null);

  useEffect(() => {
    setSafariType(defaultSafariType);
  }, [defaultSafariType]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setSavedInquiries(JSON.parse(raw));
      }
    } catch {
      // ignore storage failures
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateSafariInquiry({ name, email, preferredDate, guests });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    const inquiry: SafariInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      safariType,
      preferredDate,
      guests,
      blockPreference,
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    const next = [inquiry, ...savedInquiries].slice(0, 5);
    setSavedInquiries(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage failures
    }
    setErrors({});
    setJustSubmitted(inquiry);
    setName('');
    setEmail('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#122E21]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#D6E1DC] pb-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#1E4D36]">Safari Planning Inquiry</p>
            <h2 id="inquiry-modal-title" className="mt-1 font-editorial text-2xl font-semibold text-[#122E21]">
              Plan Your Yala Safari
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close safari inquiry form"
            className="rounded-lg border border-[#D6E1DC] p-1.5 text-[#1A211E] hover:bg-[#F6F2EA]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-4 rounded-xl bg-[#F2F7FA] p-3.5 text-xs leading-relaxed text-[#4B5952]">
          This planning worksheet saves your safari preferences locally on your device. No payment is taken and submitting does not confirm an official booking—please arrange final permits and tickets directly with the Department of Wildlife Conservation (dwc.gov.lk) or a licensed operator.
        </p>

        {justSubmitted && (
          <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#1E4D36]/25 bg-[#EEF6F1] p-4 text-sm text-[#122E21]">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D36]" />
            <div>
              <p className="font-semibold">Inquiry saved locally for {justSubmitted.name}</p>
              <p className="mt-0.5 text-xs text-[#4B5952]">{formatInquirySummary(justSubmitted)}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-name" className="block text-xs font-semibold text-[#122E21]">
                Full Name *
              </label>
              <input
                id="inq-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="mt-1.5 w-full rounded-lg border border-[#D6E1DC] bg-white px-3.5 py-2.5 text-sm text-[#1A211E] focus:border-[#1E4D36] focus:outline-none focus:ring-2 focus:ring-[#1E4D36]/20"
              />
              {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="inq-email" className="block text-xs font-semibold text-[#122E21]">
                Email Address *
              </label>
              <input
                id="inq-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 w-full rounded-lg border border-[#D6E1DC] bg-white px-3.5 py-2.5 text-sm text-[#1A211E] focus:border-[#1E4D36] focus:outline-none focus:ring-2 focus:ring-[#1E4D36]/20"
              />
              {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-type" className="block text-xs font-semibold text-[#122E21]">
                Safari Experience
              </label>
              <select
                id="inq-type"
                value={safariType}
                onChange={(e) => setSafariType(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#D6E1DC] bg-white px-3.5 py-2.5 text-sm text-[#1A211E] focus:border-[#1E4D36] focus:outline-none"
              >
                {SAFARI_EXPERIENCES.map((exp) => (
                  <option key={exp.id} value={exp.name}>
                    {exp.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="inq-block" className="block text-xs font-semibold text-[#122E21]">
                Preferred Park Block
              </label>
              <select
                id="inq-block"
                value={blockPreference}
                onChange={(e) => setBlockPreference(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#D6E1DC] bg-white px-3.5 py-2.5 text-sm text-[#1A211E] focus:border-[#1E4D36] focus:outline-none"
              >
                {PARK_BLOCKS.filter((b) => b.id !== 'block-4').map((block) => (
                  <option key={block.id} value={`${block.code} (${block.name})`}>
                    {block.code} — {block.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="inq-date" className="block text-xs font-semibold text-[#122E21]">
                Preferred Date *
              </label>
              <input
                id="inq-date"
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#D6E1DC] bg-white px-3.5 py-2.5 text-sm text-[#1A211E] focus:border-[#1E4D36] focus:outline-none"
              />
              {errors.preferredDate && <p className="mt-1 text-xs text-red-700">{errors.preferredDate}</p>}
            </div>

            <div>
              <label htmlFor="inq-guests" className="block text-xs font-semibold text-[#122E21]">
                Number of Guests (1–12) *
              </label>
              <input
                id="inq-guests"
                type="number"
                min={1}
                max={12}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1.5 w-full rounded-lg border border-[#D6E1DC] bg-white px-3.5 py-2.5 text-sm text-[#1A211E] tabular-nums focus:border-[#1E4D36] focus:outline-none"
              />
              {errors.guests && <p className="mt-1 text-xs text-red-700">{errors.guests}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="inq-notes" className="block text-xs font-semibold text-[#122E21]">
              Photography, Birding, or Family Notes
            </label>
            <textarea
              id="inq-notes"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., bringing telephoto gear, quiet pace preferred, travelling with children..."
              className="mt-1.5 w-full rounded-lg border border-[#D6E1DC] bg-white px-3.5 py-2.5 text-sm text-[#1A211E] focus:border-[#1E4D36] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#D6E1DC] px-5 py-2.5 text-sm font-medium text-[#1A211E] hover:bg-[#F6F2EA]"
            >
              Close
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#1E4D36] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#122E21]"
            >
              Save Safari Inquiry
            </button>
          </div>
        </form>

        {savedInquiries.length > 0 && (
          <div className="mt-6 border-t border-[#D6E1DC] pt-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#4B5952]">
              Your Saved Draft Inquiries ({savedInquiries.length})
            </h3>
            <ul className="mt-2.5 space-y-2 text-xs text-[#1A211E]">
              {savedInquiries.map((item) => (
                <li
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F6F2EA] px-3.5 py-2"
                >
                  <span className="font-medium">{item.name} — {formatInquirySummary(item)}</span>
                  <span className="text-[#4B5952]">{item.blockPreference}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
