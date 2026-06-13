import { Link } from "react-router-dom";
import { Feather } from "lucide-react";

export default function NotFound() {
  return (
    <div className="max-w-md mx-auto px-6 py-32 text-center">
      <Feather className="text-marigold mx-auto mb-5" size={36} />
      <h1 className="font-display text-4xl font-medium text-indigo mb-3">Page not found</h1>
      <p className="text-ink/60 text-sm mb-8">
        This page seems to have flown off somewhere. Let's get you back.
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 bg-marigold text-indigo font-display font-semibold px-6 py-3 rounded-full hover:bg-marigold-dark hover:text-white transition-colors"
      >
        Back to home
      </Link>
    </div>
  );
}
