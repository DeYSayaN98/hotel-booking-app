import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MessageSquarePlus,
  Quote,
  Star,
  X,
  CheckCircle2,
} from 'lucide-react';
import RevealSection from '../common/RevealSection';

const PER_PAGE = 3;

const formatReviewDate = (raw) => {
  if (!raw) return '';
  const str = String(raw).trim();
  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) return str.slice(0, 10);
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const Stars = ({ value, size = 'w-4 h-4' }) => {
  const rounded = Math.round(Number(value) || 0);
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          className={`${size} ${
            n <= rounded ? 'fill-[#9A7B4F] text-[#9A7B4F]' : 'text-[#D6CFC2]'
          }`}
        />
      ))}
    </span>
  );
};

const empty = { guestName: '', location: '', rating: 5, comment: '', website: '' };

/** Published guest feedback + a collapsible form for new reviews (they wait for admin approval). */
export default function ReviewsSection({ feedback = [], onSubmit }) {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [page, setPage] = useState(0);

  const published = useMemo(
    () =>
      feedback
        .filter((f) => f.isActive)
        .sort((a, b) =>
          String(b.createdAt || b.id || '').localeCompare(String(a.createdAt || a.id || '')),
        ),
    [feedback],
  );

  const average = useMemo(
    () =>
      published.length
        ? published.reduce((s, f) => s + Number(f.rating || 0), 0) / published.length
        : 0,
    [published],
  );

  const totalPages = Math.max(1, Math.ceil(published.length / PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);

  // Only mount the active slide's cards in the DOM for optimal performance
  const shown = useMemo(
    () => published.slice(safePage * PER_PAGE, safePage * PER_PAGE + PER_PAGE),
    [published, safePage],
  );

  const submit = async (e) => {
    e.preventDefault();
    if (form.website) {
      setForm(empty);
      return; // hidden honeypot field: only bots fill it
    }
    setSubmitting(true);
    setStatus('');
    try {
      await onSubmit(form);
      setForm(empty);
      setStatus('sent');
    } catch (err) {
      setStatus(err.message || 'Could not submit your feedback. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const field =
    'w-full bg-[#FCFAF6] border border-[#E7E2D8] px-3.5 py-2.5 text-sm text-[#1C1917] focus:border-[#9A7B4F] focus:bg-white focus:outline-none';

  return (
    <section
      id="guest-reviews"
      className="py-24 px-4 sm:px-8 bg-[#FCFAF6] border-t border-[#E7E2D8]"
    >
      <div className="max-w-7xl mx-auto">
        <RevealSection>
          {/* Top Header Bar: Title + Rating Summary Pill + Toggle Form Button */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E7E2D8]">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">
                Guest Voices
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917]">
                What Our Guests Say
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              {published.length > 0 && (
                <div className="flex items-center gap-4 bg-white border border-[#E7E2D8] px-5 py-3">
                  <p className="font-serif text-3xl text-[#1C1917] leading-none">
                    {average.toFixed(1)}
                    <span className="text-sm text-[#78716C] font-sans"> / 5</span>
                  </p>
                  <div className="border-l border-[#E7E2D8] pl-4">
                    <Stars value={average} size="w-3.5 h-3.5" />
                    <p className="text-[11px] text-[#78716C] mt-1">
                      {published.length} guest {published.length === 1 ? 'review' : 'reviews'}
                    </p>
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  setIsFormOpen((prev) => !prev);
                  if (status === 'sent') setStatus('');
                }}
                className="inline-flex items-center gap-2.5 px-5 py-3.5 bg-[#1C1917] text-[#FCFAF6] text-[10px] uppercase tracking-[0.22em] font-semibold hover:bg-[#9A7B4F] transition-colors"
              >
                {isFormOpen ? (
                  <>
                    <X className="w-4 h-4" />
                    Close Form
                  </>
                ) : (
                  <>
                    <MessageSquarePlus className="w-4 h-4" />
                    Share Your Experience
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Collapsible Review Form (Hidden Until Clicked) */}
          {isFormOpen && (
            <form
              onSubmit={submit}
              className="mt-8 bg-white border border-[#E7E2D8] p-6 sm:p-10 shadow-sm space-y-5"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#E7E2D8] pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#9A7B4F]">
                    Guestbook Entry
                  </p>
                  <h3 className="font-serif text-2xl text-[#1C1917] mt-1">
                    Share Your Experience
                  </h3>
                  <p className="text-xs text-[#78716C] mt-1">
                    Stayed with us? Tell future guests what it was like. Reviews appear after our team approves them.
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close review form"
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 text-[#78716C] hover:text-[#1C1917]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {status === 'sent' ? (
                <div className="bg-[#FCFAF6] border border-[#E7E2D8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-serif text-lg text-[#1C1917]">
                        Thank you for sharing your stay!
                      </p>
                      <p className="text-xs text-[#57534E] mt-0.5">
                        Your review will appear on the page once our team approves it.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('');
                      setIsFormOpen(false);
                    }}
                    className="px-4 py-2 border border-[#E7E2D8] text-[10px] uppercase tracking-[0.18em] text-[#1C1917] hover:border-[#9A7B4F] shrink-0"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-[#57534E] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        className={field}
                        placeholder="Your name *"
                        required
                        value={form.guestName}
                        onChange={(e) => setForm({ ...form, guestName: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-[#57534E] mb-1.5">
                        Your City (Optional)
                      </label>
                      <input
                        className={field}
                        placeholder="Your city (optional)"
                        value={form.location}
                        onChange={(e) => setForm({ ...form, location: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.18em] text-[#57534E] mb-1.5">
                        Your Rating
                      </label>
                      <div
                        className="flex items-center gap-1.5 h-[42px] px-3.5 bg-[#FCFAF6] border border-[#E7E2D8]"
                        role="radiogroup"
                        aria-label="Your rating"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <button
                            type="button"
                            key={n}
                            aria-label={`${n} star${n > 1 ? 's' : ''}`}
                            onClick={() => setForm({ ...form, rating: n })}
                            className="p-0.5 hover:scale-110 transition-transform"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                n <= form.rating
                                  ? 'fill-[#9A7B4F] text-[#9A7B4F]'
                                  : 'text-[#D6CFC2]'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-xs text-[#57534E]">
                          {form.rating}.0 / 5
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.18em] text-[#57534E] mb-1.5">
                      Your Experience *
                    </label>
                    <textarea
                      className={field}
                      rows={3}
                      placeholder="How was your stay? *"
                      required
                      value={form.comment}
                      onChange={(e) => setForm({ ...form, comment: e.target.value })}
                    />
                  </div>

                  <input
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                  />

                  {status && status !== 'sent' && (
                    <p className="text-xs text-red-700">{status}</p>
                  )}

                  <div className="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-5 py-3 border border-[#E7E2D8] text-[10px] uppercase tracking-[0.2em] text-[#57534E] hover:text-[#1C1917]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="px-7 py-3 bg-[#9A7B4F] text-white text-[10px] uppercase tracking-[0.22em] font-semibold hover:bg-[#82663F] disabled:opacity-60 transition-colors"
                    >
                      {submitting ? 'Submitting…' : 'Submit Feedback'}
                    </button>
                  </div>
                </>
              )}
            </form>
          )}

          {/* Paginated Reviews Grid */}
          {published.length > 0 ? (
            <>
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {shown.map((f) => {
                  const initials = (f.guestName || 'G')
                    .split(' ')
                    .map((p) => p[0])
                    .slice(0, 2)
                    .join('')
                    .toUpperCase();
                  const formattedDate = formatReviewDate(f.createdAt);

                  return (
                    <figure
                      key={f.id}
                      className="bg-white border border-[#E7E2D8] p-7 flex flex-col justify-between hover:border-[#9A7B4F]/60 hover:shadow-md transition-all"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-5">
                          <Stars value={f.rating} size="w-3.5 h-3.5" />
                          <Quote className="w-5 h-5 text-[#9A7B4F]/30" />
                        </div>
                        <blockquote className="font-serif text-[17px] text-[#1C1917] leading-relaxed">
                          “{f.comment}”
                        </blockquote>
                      </div>

                      <figcaption className="mt-7 pt-4 border-t border-[#E7E2D8] flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#F5F1E8] border border-[#E7E2D8] flex items-center justify-center font-serif text-xs text-[#9A7B4F] shrink-0">
                          {initials}
                        </div>
                        <div className="min-w-0">
                          <span className="block text-xs font-medium text-[#1C1917] truncate">
                            {f.guestName}
                          </span>
                          <span className="block text-[11px] text-[#78716C] truncate">
                            {f.location ? `${f.location}` : 'Verified Guest'}
                            {formattedDate ? ` · ${formattedDate}` : ''}
                          </span>
                        </div>
                      </figcaption>
                    </figure>
                  );
                })}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="mt-10 pt-6 border-t border-[#E7E2D8] flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[#78716C]">
                    Showing{' '}
                    <strong className="text-[#1C1917]">
                      {safePage * PER_PAGE + 1}–
                      {Math.min((safePage + 1) * PER_PAGE, published.length)}
                    </strong>{' '}
                    of <strong className="text-[#1C1917]">{published.length}</strong> reviews
                  </p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPage((p) => Math.max(0, p - 1))}
                      disabled={safePage === 0}
                      aria-label="Previous reviews page"
                      className="p-2.5 border border-[#E7E2D8] bg-white text-[#1C1917] hover:border-[#9A7B4F] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {Array.from({ length: totalPages }, (_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setPage(idx)}
                        aria-label={`Page ${idx + 1}`}
                        className={`h-9 min-w-[36px] px-2.5 text-xs border transition-colors ${
                          idx === safePage
                            ? 'bg-[#1C1917] text-white border-[#1C1917]'
                            : 'bg-white text-[#57534E] border-[#E7E2D8] hover:border-[#9A7B4F]'
                        }`}
                      >
                        {idx + 1}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                      disabled={safePage >= totalPages - 1}
                      aria-label="Next reviews page"
                      className="p-2.5 border border-[#E7E2D8] bg-white text-[#1C1917] hover:border-[#9A7B4F] disabled:opacity-40 disabled:pointer-events-none transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="mt-10 bg-white border border-[#E7E2D8] p-8 text-center">
              <p className="text-sm text-[#78716C]">Be the first to share your stay with us.</p>
            </div>
          )}
        </RevealSection>
      </div>
    </section>
  );
}
