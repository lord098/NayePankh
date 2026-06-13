import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

export default function Contact() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  if (sent) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <CheckCircle2 className="text-sage-dark mx-auto mb-5" size={56} />
          <h1 className="font-display text-2xl text-indigo font-semibold mb-2">Message sent</h1>
          <p className="text-ink/60 text-sm leading-relaxed">
            Thanks for reaching out — our team will get back to you within 2 business days.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 lg:px-10 py-14 md:py-20 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="font-display text-3xl md:text-4xl font-medium text-indigo mb-4">Get in touch</h1>
        <p className="text-ink/60 leading-relaxed mb-8">
          Questions about a campaign, partnership ideas, or just want to say hello — we'd love to hear from you.
        </p>

        <div className="space-y-4 text-sm text-ink/70">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-indigo/5 flex items-center justify-center text-indigo"><Mail size={16} /></span>
            contact@nayepankh.com
          </div>
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-indigo/5 flex items-center justify-center text-indigo"><Phone size={16} /></span>
            +91 8318500748
          </div>
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-full bg-indigo/5 flex items-center justify-center text-indigo"><MapPin size={16} /></span>
            Lucknow, Uttar Pradesh, India
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(() => setSent(true))} className="bg-white border border-indigo/8 rounded-3xl p-6 md:p-8 space-y-4">
        <div>
          <input {...register("name")} placeholder="Full name" className="input" />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <input {...register("email")} placeholder="Email address" className="input" />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
        </div>
        <div>
          <textarea {...register("message")} placeholder="Your message" rows={5} className="input" />
          {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
        </div>
        <button type="submit" className="w-full bg-marigold text-indigo font-display font-semibold py-3.5 rounded-full hover:bg-marigold-dark hover:text-white transition-colors">
          Send message
        </button>
      </form>
    </div>
  );
}
