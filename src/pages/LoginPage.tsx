import React from "react";
import { useNavigate } from "react-router-dom";
import SocialButton from "../ui/SocialButton";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const EmailSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
});

type EmailForm = z.infer<typeof EmailSchema>;

export default function LoginPage() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailForm>({
    resolver: zodResolver(EmailSchema),
    mode: "onTouched",
  });

  function onSubmit(data: EmailForm) {
    navigate("/sign-in");
  }

  return (
    <section aria-labelledby="signin-heading" className="mx-auto max-w-md">
      <h1 id="signin-heading" className="text-2xl font-bold mb-2">
        Sign in to your account
      </h1>
      <p className="mb-6 text-sm text-slate-600">
        Use your email or any social provider configured for this app.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-lg shadow-lg"
      >
        <label htmlFor="email" className="block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          type="email"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="w-full rounded-lg px-3 py-2 text-sm rounded-1x4 shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
          {...register("email")}
        />
        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="mt-2 text-sm text-red-600"
          >
            {errors.email.message}
          </p>
        )}

        <div className="mt-4">
          <button
            type="submit"
            className="w-full py-2 px-4 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-60"
            disabled={isSubmitting}
          >
            Continue
          </button>
        </div>

        <div className="my-4 flex items-center gap-3">
          <span className="flex-1 h-px bg-slate-200" aria-hidden />
          <span className="text-xs text-slate-500">Or continue with</span>
          <span className="flex-1 h-px bg-slate-200" aria-hidden />
        </div>

        <div
          className="grid grid-cols-3 gap-3"
          role="group"
          aria-label="Social sign-in"
        >
          <SocialButton
            provider="Google"
            onClick={() => navigate("/sign-in")}
            className="bg-gray-100 shadow hover:bg-slate-100 border-slate-200"
          >
            GOOGLE
          </SocialButton>
          <SocialButton
            provider="Facebook"
            onClick={() => navigate("/sign-in")}
            className="bg-gray-100 shadow hover:bg-slate-100 border-slate-200"
          >
            FACEBOOK
          </SocialButton>
          <SocialButton
            provider="Apple"
            onClick={() => navigate("/sign-in")}
            className="bg-gray-100 shadow hover:bg-slate-100 border-slate-200"
          >
            APPLE
          </SocialButton>
        </div>

        <p className="mt-6 text-xs text-slate-800">
          We respect your privacy. Your authentication is handled by Iben.
        </p>
      </form>
    </section>
  );
}
