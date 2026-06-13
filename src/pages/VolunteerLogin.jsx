import { Link, useNavigate } from "react-router-dom";
import { Feather } from "lucide-react";
import AuthForm from "../components/volunteer/AuthForm";

export default function VolunteerLogin() {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto px-6 py-14 md:py-20">
      <div className="text-center mb-8">
        <Feather className="text-marigold mx-auto mb-3" size={32} />
        <h1 className="font-display text-3xl font-medium text-indigo mb-2">Welcome back</h1>
        <p className="text-ink/60 text-sm">Log in to view your volunteer dashboard.</p>
      </div>

      <div className="bg-white border border-indigo/8 rounded-3xl p-6 md:p-8">
        <AuthForm mode="login" onSuccess={() => navigate("/volunteer/dashboard")} />
      </div>

      <p className="text-center text-sm text-ink/50 mt-6">
        New here?{" "}
        <Link to="/volunteer" className="text-marigold-dark font-semibold">
          Create an account
        </Link>
      </p>
    </div>
  );
}
