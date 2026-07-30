
import {
  useState,
  type FormEvent,
} from "react";

import { Link } from "react-router-dom";

import { validateForm } from "../validation/validator";

import {
  forgotPasswordValidationConfig,
} from "../validation/rules";

import type {
  ValidationErrors,
} from "../validation/types";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const [errors, setErrors] =
    useState<ValidationErrors>({});

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [isSuccess, setIsSuccess] =
    useState(false);

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSuccess(false);

    const formData = {
      email,
    };

    const validationErrors = validateForm(
      formData,
      forgotPasswordValidationConfig
    );

    setErrors(validationErrors);

    if (
      Object.keys(validationErrors).length > 0
    ) {
      return;
    }

    setIsSubmitting(true);

    /**
     * Simulate an API request.
     *
     * In a real application, this would
     * call the backend password reset API.
     */
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  const handleEmailChange = (
    value: string
  ) => {
    setEmail(value);

    if (errors.email) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        email: "",
      }));
    }

    if (isSuccess) {
      setIsSuccess(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">

          {/* Logo */}
          <div className="mb-10 flex justify-center">
            <Link
              to="/login"
              className="flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg">
                A
              </div>

              <span className="text-xl font-bold tracking-tight text-slate-900">
                AuthFlow
              </span>
            </Link>
          </div>

          {/* Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">

            {!isSuccess ? (
              <>
                {/* Header */}
                <div className="mb-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.8}
                      stroke="currentColor"
                      className="h-6 w-6"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.917l-7.5 4.615a2.25 2.25 0 01-2.36 0l-7.5-4.615A2.25 2.25 0 012.25 6.993V6.75"
                      />
                    </svg>
                  </div>

                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                    Forgot your password?
                  </h1>

                  <p className="mt-3 text-sm leading-6 text-slate-500">
                    No worries. Enter the email address
                    associated with your account and we'll
                    send you a link to reset your password.
                  </p>
                </div>

                {/* Form */}
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="forgotPasswordEmail"
                      className="mb-2 block text-sm font-medium text-slate-700"
                    >
                      Email address
                    </label>

                    <input
                      id="forgotPasswordEmail"
                      type="email"
                      value={email}
                      onChange={(event) =>
                        handleEmailChange(
                          event.target.value
                        )
                      }
                      placeholder="you@example.com"
                      aria-invalid={Boolean(
                        errors.email
                      )}
                      aria-describedby={
                        errors.email
                          ? "forgot-email-error"
                          : undefined
                      }
                      className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                        errors.email
                          ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                          : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                      }`}
                    />

                    {errors.email && (
                      <p
                        id="forgot-email-error"
                        className="mt-2 text-sm text-red-600"
                        role="alert"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting
                      ? "Sending reset link..."
                      : "Send reset link"}
                  </button>
                </form>

                {/* Back to Login */}
                <div className="mt-7 text-center">
                  <Link
                    to="/login"
                    className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
                  >
                    ← Back to sign in
                  </Link>
                </div>
              </>
            ) : (
              /* Success State */
              <div className="text-center">

                {/* Success Icon */}
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="h-7 w-7 text-green-600"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>

                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  Check your email
                </h1>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  If an account exists for{" "}
                  <span className="font-semibold text-slate-700">
                    {email}
                  </span>
                  , we've sent instructions to reset
                  your password.
                </p>

                <div className="mt-6 rounded-xl bg-slate-50 p-4 text-left">
                  <p className="text-xs leading-5 text-slate-500">
                    Didn't receive the email? Check your
                    spam folder or try sending the reset
                    link again.
                  </p>
                </div>

                {/* Actions */}
                <div className="mt-7 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      setIsSuccess(false)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Try another email
                  </button>

                  <Link
                    to="/login"
                    className="block w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Back to sign in
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <p className="mt-8 text-center text-xs text-slate-400">
            © 2026 AuthFlow. All rights reserved.
          </p>
        </div>
      </div>
    </main>
  );
}

export default ForgotPasswordPage;

