import { useState } from 'react';
import { Star } from 'lucide-react';
import RevealSection from '../common/RevealSection';

const Stars = ({ value, size = 'w-4 h-4' }) => (
  <span className="inline-flex gap-0.5" aria-label={`${value} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map((n) => (
      <Star
        key={n}
        className={`${size} ${n <= Math.round(value) ? 'fill-[#9A7B4F] text-[#9A7B4F]' : 'text-[#D6CFC2]'}`}
      />
    ))}
  </span>
);
const empty = { guestName: '', location: '', rating: 5, comment: '', website: '' };

/** Published guest feedback + a form for new reviews (they wait for admin approval). */
export default function ReviewsSection({ feedback, onSubmit }) {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState('');
  const [showAll, setShowAll] = useState(false);

  const published = feedback
    .filter((f) => f.isActive)
    .sort((a, b) => String(b.id).localeCompare(String(a.id)));
  const average = published.length
    ? published.reduce((s, f) => s + Number(f.rating), 0) / published.length
    : 0;
  const shown = showAll ? published : published.slice(0, 6);

  const submit = async (e) => {
    e.preventDefault();
    if (form.website) return setForm(empty); // hidden field: only bots fill it
    try {
      await onSubmit(form);
      setForm(empty);
      setStatus('sent');
    } catch (err) {
      setStatus(err.message);
    }
  };
  const field =
    'w-full bg-[#FCFAF6] border border-[#E7E2D8] px-3.5 py-2.5 text-sm focus:border-[#9A7B4F] focus:outline-none';

  return (
    <section id="guest-reviews" className="py-24 px-4 sm:px-8 max-w-7xl mx-auto">
      <RevealSection>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[#9A7B4F] mb-2">Guest Voices</p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#1C1917]">
              What Our Guests Say
            </h2>
          </div>
          {published.length > 0 && (
            <div className="text-right">
              <p className="font-serif text-4xl text-[#1C1917]">
                {average.toFixed(1)}
                <span className="text-lg text-[#78716C]"> / 5</span>
              </p>
              <Stars value={average} />
              <p className="text-[11px] text-[#78716C] mt-1">
                {published.length} guest {published.length === 1 ? 'review' : 'reviews'}
              </p>
            </div>
          )}
        </div>

        {published.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {shown.map((f) => (
                <figure key={f.id} className="bg-white border border-[#E7E2D8] p-6 flex flex-col">
                  <Stars value={f.rating} />
                  <blockquote className="text-sm text-[#57534E] font-light leading-relaxed mt-3 flex-1">
                    “{f.comment}”
                  </blockquote>
                  <figcaption className="mt-4 pt-4 border-t border-[#E7E2D8] text-xs">
                    <span className="font-medium text-[#1C1917]">{f.guestName}</span>
                    {f.location && <span className="text-[#78716C]"> · {f.location}</span>}
                    {f.createdAt && <span className="block text-[#A8A29E] mt-0.5">{f.createdAt}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
            {published.length > 6 && (
              <div className="text-center mt-8">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="px-6 py-2.5 border border-[#1C1917] text-[10px] uppercase tracking-[0.2em] hover:bg-[#1C1917] hover:text-white transition-colors"
                >
                  {showAll ? 'Show fewer' : `Show all ${published.length} reviews`}
                </button>
              </div>
            )}
          </>
        ) : (
          <p className="text-sm text-[#78716C]">Be the first to share your stay with us.</p>
        )}
      </RevealSection>

      <form
        onSubmit={submit}
        className="mt-14 bg-white border border-[#E7E2D8] p-6 sm:p-8 max-w-3xl mx-auto space-y-4"
      >
        <h3 className="font-serif text-2xl text-[#1C1917]">Share Your Experience</h3>
        <p className="text-xs text-[#78716C]">
          Stayed with us? Tell future guests what it was like. Reviews appear after our team approves them.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            className={field}
            placeholder="Your name *"
            required
            value={form.guestName}
            onChange={(e) => setForm({ ...form, guestName: e.target.value })}
          />
          <input
            className={field}
            placeholder="Your city (optional)"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
          />
        </div>
        <div className="flex items-center gap-2" role="radiogroup" aria-label="Your rating">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#57534E] mr-2">Your rating</span>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              type="button"
              key={n}
              aria-label={`${n} star${n > 1 ? 's' : ''}`}
              onClick={() => setForm({ ...form, rating: n })}
            >
              <Star
                className={`w-6 h-6 ${n <= form.rating ? 'fill-[#9A7B4F] text-[#9A7B4F]' : 'text-[#D6CFC2]'}`}
              />
            </button>
          ))}
        </div>
        <textarea
          className={field}
          rows={4}
          placeholder="How was your stay? *"
          required
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
        />
        <input
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
        <div className="flex flex-wrap items-center gap-4">
          <button className="px-7 py-3 bg-[#9A7B4F] text-white text-[10px] uppercase tracking-[0.22em] font-semibold hover:bg-[#82663F]">
            Submit Feedback
          </button>
          {status === 'sent' && (
            <p className="text-xs text-emerald-700">
              Thank you! Your review will appear once it is approved.
            </p>
          )}
          {status && status !== 'sent' && <p className="text-xs text-red-700">{status}</p>}
        </div>
      </form>
    </section>
  );
}
