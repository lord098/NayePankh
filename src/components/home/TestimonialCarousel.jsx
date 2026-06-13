import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "../../utils/data";

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  const next = () => setIndex((i) => (i + 1) % testimonials.length);
  const prev = () => setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const current = testimonials[index];

  return (
    <section className="max-w-4xl mx-auto px-6 lg:px-10 py-20 md:py-28">
      <p className="text-marigold-dark font-semibold text-sm uppercase tracking-widest mb-3 text-center">
        Voices from the field
      </p>
      <h2 className="font-display text-3xl md:text-4xl font-medium text-indigo text-center mb-12">
        Stories of new wings
      </h2>

      <div className="relative bg-white rounded-3xl border border-indigo/8 p-8 md:p-12 text-center min-h-[260px] flex flex-col items-center justify-center">
        <Quote className="text-marigold mb-4" size={32} />

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
          >
            <p className="font-display text-xl md:text-2xl text-ink leading-relaxed max-w-2xl mx-auto">
              "{current.quote}"
            </p>
            <div className="flex items-center justify-center gap-3 mt-6">
              <img
                src={current.image}
                alt={current.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-semibold text-indigo text-sm">{current.name}</p>
                <p className="text-xs text-ink/50">{current.role}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <button
          onClick={prev}
          aria-label="Previous testimonial"
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-paper border border-indigo/10 flex items-center justify-center text-indigo hover:bg-indigo hover:text-paper transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={next}
          aria-label="Next testimonial"
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-paper border border-indigo/10 flex items-center justify-center text-indigo hover:bg-indigo hover:text-paper transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="flex justify-center gap-2 mt-6">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-marigold" : "w-2 bg-indigo/15"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
