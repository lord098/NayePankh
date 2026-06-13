import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle2, HandHeart } from "lucide-react";
import AuthForm from "../components/volunteer/AuthForm";

export default function VolunteerSignup() {
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
          <CheckCircle2 className="text-sage-dark mx-auto mb-5" size={56} />
          <h1 className="font-display text-2xl text-indigo font-semibold mb-2">Welcome aboard!</h1>
          <p className="text-ink/60 text-sm leading-relaxed mb-6">
            Your volunteer account has been created. You can now view upcoming events and track your hours.
          </p>
          <Link
            to="/volunteer/dashboard"
            className="inline-flex items-center gap-2 bg-marigold text-indigo font-display font-semibold px-6 py-3 rounded-full hover:bg-marigold-dark hover:text-white transition-colors"
          >
            Go to dashboard
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto px-6 py-14 md:py-20">
      <div className="text-center mb-8">
        <HandHeart className="text-marigold mx-auto mb-3" size={32} />
        <h1 className="font-display text-3xl font-medium text-indigo mb-2">Join as a volunteer</h1>
        <p className="text-ink/60 text-sm">A few details and you're ready to help.</p>
      </div>

      <div className="bg-white border border-indigo/8 rounded-3xl p-6 md:p-8">
        <AuthForm mode="signup" onSuccess={() => setDone(true)} />
      </div>

      <p className="text-center text-sm text-ink/50 mt-6">
        Already a volunteer?{" "}
        <Link to="/volunteer/login" className="text-marigold-dark font-semibold">
          Log in
        </Link>
      </p>
    </div>
  );
}
