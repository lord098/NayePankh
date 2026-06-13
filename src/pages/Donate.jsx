import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ShieldCheck, CreditCard, Smartphone, Landmark, CheckCircle2 } from "lucide-react";
import { campaigns } from "../utils/data";

const presetAmounts = [500, 1000, 2500, 5000];

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Enter a valid email address"),
  phone: z
    .string()
    .min(10, "Enter a valid 10-digit phone number")
    .max(10, "Enter a valid 10-digit phone number")
    .regex(/^\d+$/, "Phone number should contain only digits"),
  pan: z
    .string()
    .optional()
    .or(z.literal("")),
});

export default function Donate() {
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState("");
  const [campaignId, setCampaignId] = useState("general");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });

  const finalAmount = customAmount ? Number(customAmount) : amount;

  const onSubmit = (data) => {
    console.log("Donation submitted", { ...data, amount: finalAmount, campaignId, paymentMethod });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <CheckCircle2 className="text-sage-dark mx-auto mb-5" size={56} />
          <h1 className="font-display text-2xl text-indigo font-semibold mb-2">Thank you!</h1>
          <p className="text-ink/60 text-sm leading-relaxed">
            Your contribution of ₹{finalAmount.toLocaleString("en-IN")} has been received.
            A receipt will be sent to your email shortly.
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 lg:px-10 py-14 md:py-20">
      <div className="text-center mb-10">
        <Heart className="text-marigold mx-auto mb-3" size={32} />
        <h1 className="font-display text-3xl md:text-4xl font-medium text-indigo mb-2">
          Give a community its wings
        </h1>
        <p className="text-ink/60 text-sm">
          100% of your donation goes directly to programs on the ground.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white border border-indigo/8 rounded-3xl p-6 md:p-10 space-y-8">
        {/* Campaign selector */}
        <div>
          <label className="block text-sm font-semibold text-indigo mb-2">Where should this go?</label>
          <select
            value={campaignId}
            onChange={(e) => setCampaignId(e.target.value)}
            className="w-full border border-indigo/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/50"
          >
            <option value="general">General Fund — wherever needed most</option>
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        {/* Amount selector */}
        <div>
          <label className="block text-sm font-semibold text-indigo mb-3">Choose an amount</label>
          <div className="grid grid-cols-4 gap-3 mb-3">
            {presetAmounts.map((a) => (
              <button
                type="button"
                key={a}
                onClick={() => {
                  setAmount(a);
                  setCustomAmount("");
                }}
                className={`py-3 rounded-xl font-display font-semibold text-sm border transition-colors ${
                  amount === a && !customAmount
                    ? "bg-indigo text-paper border-indigo"
                    : "border-indigo/10 text-indigo hover:border-indigo/30"
                }`}
              >
                ₹{a.toLocaleString("en-IN")}
              </button>
            ))}
          </div>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/40 text-sm">₹</span>
            <input
              type="number"
              min="1"
              placeholder="Enter custom amount"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="w-full pl-8 pr-4 py-3 rounded-xl border border-indigo/10 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/50"
            />
          </div>
        </div>

        {/* Donor info */}
        <div>
          <label className="block text-sm font-semibold text-indigo mb-3">Your details</label>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <input
                {...register("name")}
                placeholder="Full name"
                className="w-full px-4 py-3 rounded-xl border border-indigo/10 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/50"
              />
              {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <input
                {...register("phone")}
                placeholder="Phone number"
                className="w-full px-4 py-3 rounded-xl border border-indigo/10 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/50"
              />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
            </div>
            <div className="md:col-span-2">
              <input
                {...register("email")}
                placeholder="Email address"
                className="w-full px-4 py-3 rounded-xl border border-indigo/10 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/50"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
            <div className="md:col-span-2">
              <input
                {...register("pan")}
                placeholder="PAN number (for 80G tax receipt, optional)"
                className="w-full px-4 py-3 rounded-xl border border-indigo/10 text-sm focus:outline-none focus:ring-2 focus:ring-marigold/50"
              />
            </div>
          </div>
        </div>

        {/* Payment method (mock) */}
        <div>
          <label className="block text-sm font-semibold text-indigo mb-3">Payment method</label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: "upi", label: "UPI", icon: Smartphone },
              { id: "card", label: "Card", icon: CreditCard },
              { id: "netbanking", label: "Net Banking", icon: Landmark },
            ].map((m) => (
              <button
                type="button"
                key={m.id}
                onClick={() => setPaymentMethod(m.id)}
                className={`flex flex-col items-center gap-2 py-4 rounded-xl border text-xs font-medium transition-colors ${
                  paymentMethod === m.id
                    ? "border-marigold bg-marigold/10 text-marigold-dark"
                    : "border-indigo/10 text-ink/60 hover:border-indigo/30"
                }`}
              >
                <m.icon size={20} />
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-marigold text-indigo font-display font-semibold py-4 rounded-full hover:bg-marigold-dark hover:text-white transition-colors text-lg"
        >
          Donate ₹{finalAmount ? finalAmount.toLocaleString("en-IN") : 0}
        </button>

        <div className="flex items-center justify-center gap-2 text-xs text-ink/40">
          <ShieldCheck size={14} />
          Secure payments · Tax exemption under 80G
        </div>
      </form>

      {/* FAQ */}
      <div className="mt-12">
        <h2 className="font-display text-xl font-semibold text-indigo mb-4">Frequently asked questions</h2>
        <FaqAccordion />
      </div>
    </div>
  );
}

const faqs = [
  {
    q: "Is my donation tax-deductible?",
    a: "Yes, all donations are eligible for tax exemption under Section 80G. A receipt will be emailed to you within 24 hours.",
  },
  {
    q: "How is my donation used?",
    a: "Funds go directly to the campaign you select, or to our general fund which is allocated based on the most urgent on-ground needs.",
  },
  {
    q: "Can I donate monthly?",
    a: "Recurring donations are coming soon. For now, you can return to this page each month to continue your support.",
  },
];

function FaqAccordion() {
  const [open, setOpen] = useState(null);
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => (
        <div key={i} className="bg-white border border-indigo/8 rounded-xl overflow-hidden">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="w-full text-left px-5 py-4 font-medium text-sm text-indigo flex justify-between items-center"
            aria-expanded={open === i}
          >
            {f.q}
            <span className="text-marigold-dark text-lg">{open === i ? "−" : "+"}</span>
          </button>
          <AnimatePresence>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-4 text-sm text-ink/60 leading-relaxed">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
