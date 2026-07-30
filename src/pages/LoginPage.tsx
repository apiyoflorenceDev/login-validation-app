
import {
  useState,
  type FormEvent,
} from "react";

import { Link, useNavigate } from "react-router-dom";

import { validateForm } from "../validation/validator";
import {
  loginValidationConfig,
} from "../validation/rules";

import type {
  ValidationErrors,
} from "../validation/types";

import PasswordRequirements from "../components/PasswordRequirements";

function LoginPage() {
  const navigate = useNavigate();

  // ==========================================
  // FORM STATE
  // ==========================================
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ==========================================
  // UI STATE
  // ==========================================
  const [showPassword, setShowPassword] =
    useState(false);

  const [rememberMe, setRememberMe] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [isGoogleLoading, setIsGoogleLoading] =
    useState(false);

  // ==========================================
  // VALIDATION STATE
  // ==========================================
  const [errors, setErrors] =
    useState<ValidationErrors>({});

  // ==========================================
  // SUCCESS MESSAGE
  // ==========================================
  const [successMessage, setSuccessMessage] =
    useState("");

  // ==========================================
  // NORMAL LOGIN
  // ==========================================
  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    // Clear previous messages
    setSuccessMessage("");

    // Collect form data
    const formData = {
      email,
      password,
    };

    // Run dynamic validation
    const validationErrors = validateForm(
      formData,
      loginValidationConfig
    );

    // Display validation errors
    setErrors(validationErrors);

    // Stop submission if validation fails
    if (
      Object.keys(validationErrors).length > 0
    ) {
      return;
    }

    // Start loading state
    setIsSubmitting(true);

    // Simulate API authentication request
    setTimeout(() => {
      // Store demo authentication state
      localStorage.setItem(
        "authToken",
        "email-password-demo-token"
      );

      localStorage.setItem(
        "authUser",
        JSON.stringify({
          name: email.split("@")[0],
          email,
          provider: "Email and password",
          rememberMe,
        })
      );

      setIsSubmitting(false);

      setSuccessMessage(
        "Login successful! Welcome back to AuthFlow."
      );

      // Log demo login data
      console.log("Login data:", {
        email,
        password,
        rememberMe,
      });

      // Navigate to dashboard after a short delay
      setTimeout(() => {
        navigate("/dashboard");
      }, 800);
    }, 1000);
  };

  // ==========================================
  // GOOGLE LOGIN
  // ==========================================
  const handleGoogleLogin = () => {
    // Clear previous messages
    setSuccessMessage("");

    // Start Google loading state
    setIsGoogleLoading(true);

    // Simulate Google OAuth authentication
    setTimeout(() => {
      // Store demo authentication state
      localStorage.setItem(
        "authToken",
        "google-demo-token"
      );

      localStorage.setItem(
        "authUser",
        JSON.stringify({
          name: "Google User",
          email: "google.user@example.com",
          provider: "Google",
        })
      );

      setIsGoogleLoading(false);

      // Navigate to dashboard
      navigate("/dashboard");
    }, 1200);
  };

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen flex-col lg:flex-row">

        {/* =====================================
            LEFT BRANDING SECTION
        ====================================== */}
        <section className="relative hidden overflow-hidden bg-slate-900 lg:flex lg:w-1/2">
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950" />

          <div className="relative z-10 flex w-full flex-col justify-between p-12 xl:p-16">

            {/* Logo */}
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg">
                  A
                </div>

                <span className="text-xl font-bold tracking-tight text-white">
                  AuthFlow
                </span>
              </div>
            </div>

            {/* Main Message */}
            <div className="max-w-lg">
              <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 backdrop-blur-sm">
                Secure. Simple. Reliable.
              </div>

              <h1 className="text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
                Welcome back to your workspace.
              </h1>

              <p className="mt-6 max-w-md text-lg leading-8 text-slate-300">
                Sign in securely to access your account
                and continue where you left off.
              </p>
            </div>

            {/* Footer */}
            <div className="text-sm text-slate-400">
              © 2026 AuthFlow. All rights reserved.
            </div>
          </div>
        </section>

        {/* =====================================
            RIGHT LOGIN SECTION
        ====================================== */}
        <section className="flex min-h-screen flex-1 items-center justify-center px-6 py-12 sm:px-10 lg:px-12">
          <div className="w-full max-w-md">

            {/* Mobile Logo */}
            <div className="mb-10 flex items-center justify-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg">
                A
              </div>

              <span className="text-xl font-bold tracking-tight text-slate-900">
                AuthFlow
              </span>
            </div>

            {/* Header */}
            <div className="mb-8">
              <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                Welcome back
              </h2>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Enter your details below to access your
                account.
              </p>
            </div>

            {/* Success Message */}
            {successMessage && (
              <div
                className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700"
                role="alert"
              >
                {successMessage}
              </div>
            )}

            {/* =================================
                LOGIN FORM
            ================================== */}
            <form
              className="space-y-5"
              onSubmit={handleSubmit}
              noValidate
            >

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);

                    // Clear email error while typing
                    if (errors.email) {
                      setErrors(
                        (previousErrors) => ({
                          ...previousErrors,
                          email: "",
                        })
                      );
                    }
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(
                    errors.email
                  )}
                  aria-describedby={
                    errors.email
                      ? "email-error"
                      : undefined
                  }
                  className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                    errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                      : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />

                {/* Email Error */}
                {errors.email && (
                  <p
                    id="email-error"
                    className="mt-2 text-sm text-red-600"
                    role="alert"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-indigo-600 transition hover:text-indigo-700"
                  >
                    Forgot password?
                  </Link>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    value={password}
                    onChange={(event) => {
                      setPassword(
                        event.target.value
                      );

                      // Clear password error while typing
                      if (errors.password) {
                        setErrors(
                          (previousErrors) => ({
                            ...previousErrors,
                            password: "",
                          })
                        );
                      }
                    }}
                    placeholder="Enter your password"
                    aria-invalid={Boolean(
                      errors.password
                    )}
                    aria-describedby={
                      errors.password
                        ? "password-error"
                        : undefined
                    }
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-20 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:ring-4 ${
                      errors.password
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                    }`}
                  />

                  {/* Show / Hide Password */}
                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword
                      ? "Hide"
                      : "Show"}
                  </button>
                </div>

                {/* Password Error */}
                {errors.password && (
                  <p
                    id="password-error"
                    className="mt-2 text-sm text-red-600"
                    role="alert"
                  >
                    {errors.password}
                  </p>
                )}

                {/* Password Requirements */}
                {password.length > 0 && (
                  <PasswordRequirements
                    password={password}
                  />
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <label className="flex cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) =>
                      setRememberMe(
                        event.target.checked
                      )
                    }
                    className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />

                  <span className="text-sm text-slate-600">
                    Remember me
                  </span>
                </label>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  isGoogleLoading
                }
                className="w-full rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting
                  ? "Signing in..."
                  : "Sign in"}
              </button>
            </form>

            {/* =================================
                SOCIAL LOGIN DIVIDER
            ================================== */}
            <div className="my-7 flex items-center gap-4">
              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                Or continue with
              </span>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

            {/* =================================
                GOOGLE LOGIN
            ================================== */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={
                isGoogleLoading ||
                isSubmitting
              }
              aria-label="Continue with Google"
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-4 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-4 focus:ring-slate-200 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isGoogleLoading ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />

                  Connecting to Google...
                </>
              ) : (
                <>
                  <span className="text-base font-bold">
                    G
                  </span>

                  Continue with Google
                </>
              )}
            </button>

            {/* =================================
                SIGN UP
            ================================== */}
            <p className="mt-8 text-center text-sm text-slate-500">
              Don't have an account?{" "}

              <Link
                to="/register"
                className="font-semibold text-indigo-600 hover:text-indigo-700"
              >
                Create an account
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;

