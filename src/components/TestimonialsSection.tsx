import {useEffect, useState} from 'react';
import {Check, Pencil, Plus, RotateCcw, Trash2} from 'lucide-react';
import {INITIAL_TESTIMONIALS} from '../data/cafeData';
import {Testimonial} from '../types/cafe';

const STORAGE_KEY = 'cafe_belmonte_testimonials_v1';

export function TestimonialsSection() {
  const [isEditing, setIsEditing] = useState(false);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed as Testimonial[];
        }
      }
    } catch {
      // Fall back to defaults
    }
    return INITIAL_TESTIMONIALS;
  });

  const [newName, setNewName] = useState('');
  const [newContext, setNewContext] = useState('');
  const [newQuote, setNewQuote] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(testimonials));
    } catch {
      // Ignore storage errors
    }
  }, [testimonials]);

  const handleUpdate = (id: string, field: keyof Testimonial, value: string) => {
    setTestimonials((prev) =>
      prev.map((item) => (item.id === id ? {...item, [field]: value} : item)),
    );
  };

  const handleDelete = (id: string) => {
    setTestimonials((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newQuote.trim()) return;
    setTestimonials((prev) => [
      ...prev,
      {
        id: `test-${Date.now()}`,
        guestName: newName.trim(),
        visitContext: newContext.trim() || 'Guest Visit · Kalkaji',
        quote: newQuote.trim(),
      },
    ]);
    setNewName('');
    setNewContext('');
    setNewQuote('');
  };

  const handleReset = () => {
    setTestimonials(INITIAL_TESTIMONIALS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#231710] text-[#FAF6EF]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#D4AA63] mb-2">
              Guest Notes · Editable Stories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight text-balance">
              Words from our guests
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#EFE6D8]/80 leading-relaxed">
              Memorable moments shared around our tables in Kalkaji. Update or add verified guest
              notes directly below.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isEditing && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/20 text-xs sm:text-sm font-medium text-[#FAF6EF] hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Notes</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setIsEditing((prev) => !prev)}
              aria-pressed={isEditing}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AA63] ${
                isEditing
                  ? 'bg-[#D4AA63] text-[#231710] hover:bg-[#C69749]'
                  : 'border border-white/25 bg-white/8 text-white hover:bg-white/15'
              }`}
            >
              {isEditing ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Done Editing</span>
                </>
              ) : (
                <>
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  <span>Edit Testimonials</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <article
              key={item.id}
              className="rounded-3xl bg-[#2E1E14] border border-white/10 p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-[#D4AA63] mb-1">Guest Review</label>
                    <textarea
                      rows={4}
                      value={item.quote}
                      onChange={(e) => handleUpdate(item.id, 'quote', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#231710] border border-white/15 text-sm text-[#FAF6EF] focus:outline-none focus:ring-2 focus:ring-[#D4AA63]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-[#D4AA63] mb-1">Guest Name</label>
                    <input
                      type="text"
                      value={item.guestName}
                      onChange={(e) => handleUpdate(item.id, 'guestName', e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-[#231710] border border-white/15 text-sm text-[#FAF6EF] focus:outline-none focus:ring-2 focus:ring-[#D4AA63]"
                    />
                  </div>
                  <div className="flex items-end gap-2">
                    <div className="flex-1">
                      <label className="block text-xs text-[#D4AA63] mb-1">Visit Context</label>
                      <input
                        type="text"
                        value={item.visitContext}
                        onChange={(e) => handleUpdate(item.id, 'visitContext', e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-[#231710] border border-white/15 text-sm text-[#FAF6EF] focus:outline-none focus:ring-2 focus:ring-[#D4AA63]"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label={`Remove testimonial by ${item.guestName}`}
                      className="p-2.5 rounded-xl border border-white/15 text-[#EFE6D8]/80 hover:text-red-300 hover:border-red-400/30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <blockquote className="font-serif italic text-xl sm:text-[1.35rem] leading-relaxed text-[#FAF6EF]/95">
                    “{item.quote}”
                  </blockquote>
                  <footer className="pt-4 border-t border-white/10">
                    <p className="text-sm font-semibold text-white">{item.guestName}</p>
                    <p className="mt-0.5 text-xs text-[#D4AA63]">{item.visitContext}</p>
                  </footer>
                </>
              )}
            </article>
          ))}
        </div>

        {isEditing && (
          <form
            onSubmit={handleAdd}
            className="mt-8 rounded-3xl bg-[#2E1E14] border border-white/10 p-6 sm:p-7 space-y-4"
          >
            <p className="text-xs font-semibold tracking-wide text-[#D4AA63]">
              Add New Guest Testimonial
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Guest name"
                className="px-4 py-2.5 rounded-xl bg-[#231710] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#D4AA63]"
              />
              <input
                type="text"
                value={newContext}
                onChange={(e) => setNewContext(e.target.value)}
                placeholder="Visit context (e.g. Weekend Brunch · Kalkaji)"
                className="px-4 py-2.5 rounded-xl bg-[#231710] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#D4AA63]"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                required
                value={newQuote}
                onChange={(e) => setNewQuote(e.target.value)}
                placeholder="Share what the guest loved about Cafe Belmonte"
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#231710] border border-white/15 text-sm text-white placeholder:text-white/45 focus:outline-none focus:ring-2 focus:ring-[#D4AA63]"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-[#D4AA63] hover:bg-[#C69749] text-[#231710] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Testimonial</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
