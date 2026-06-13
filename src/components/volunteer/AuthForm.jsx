import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const signupSchema = z.object({
  name: z.string().min(2, "Enter your full name"),
  email: z.string().email("Enter a valid email"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .max(10, "Enter a valid phone number")
    .regex(/^\d+$/, "Digits only"),
  area: z.string().min(2, "Enter your area or city"),
  interest: z.string().min(1, "Select an area of interest"),
});

const loginSchema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function AuthForm({ mode = "signup", onSuccess }) {
  const isSignup = mode === "signup";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(isSignup ? signupSchema : loginSchema) });

  const onSubmit = (data) => {
    console.log(`${mode} submitted`, data);
    if (onSuccess) onSuccess(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {isSignup && (
        <>
          <Field error={errors.name}>
            <input {...register("name")} placeholder="Full name" className="input" />
          </Field>
          <Field error={errors.phone}>
            <input {...register("phone")} placeholder="Phone number" className="input" />
          </Field>
          <Field error={errors.area}>
            <input {...register("area")} placeholder="Your city or area" className="input" />
          </Field>
          <Field error={errors.interest}>
            <select {...register("interest")} className="input">
              <option value="">Area of interest</option>
              <option value="education">Education</option>
              <option value="health">Health</option>
              <option value="events">Events & Outreach</option>
              <option value="admin">Admin & Operations</option>
            </select>
          </Field>
        </>
      )}

      <Field error={errors.email}>
        <input {...register("email")} placeholder="Email address" className="input" />
      </Field>

      {!isSignup && (
        <Field error={errors.password}>
          <input {...register("password")} type="password" placeholder="Password" className="input" />
        </Field>
      )}

      <button
        type="submit"
        className="w-full bg-indigo text-paper font-display font-semibold py-3.5 rounded-full hover:bg-indigo-light transition-colors"
      >
        {isSignup ? "Create volunteer account" : "Log in"}
      </button>
    </form>
  );
}

function Field({ children, error }) {
  return (
    <div>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error.message}</p>}
    </div>
  );
}
