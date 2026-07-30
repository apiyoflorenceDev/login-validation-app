
import { useState, type FormEvent } from "react";
import { validateForm } from "../validation/validator";
import { registrationValidationConfig } from "../validation/rules";
import type { ValidationErrors } from "../validation/types";
import PasswordRequirements from "../components/PasswordRequirements";
import { Link } from "react-router-dom";

function RegisterPage() {
  // Form state
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  // UI state
  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  // Validation state
  const [errors, setErrors] =
    useState<ValidationErrors>({});

  // Success message
  const [successMessage, setSuccessMessage] =
    useState("");

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setSuccessMessage("");

    const formData = {
      fullName,
      email,
      phone,
      password,
      confirmPassword,
    };

    const validationErrors = validateForm(
      formData,
      registrationValidationConfig
    );

    setErrors(validationErrors);

    if (
      Object.keys(validationErrors).length > 0
    ) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);

      setSuccessMessage(
        "Account created successfully!"
      );

      console.log(
        "Registration data:",
        formData
      );
    }, 1000);
  };

  const clearError = (
    fieldName: string
  ) => {
    if (errors[fieldName]) {
      setErrors((previousErrors) => ({
        ...previousErrors,
        [fieldName]: "",
      }));
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <div className="flex min-h-screen">

        <section className="flex w-full items-center justify-center px-6 py-12">
          <div className="w-full max-w-lg">

            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-600 text-xl font-bold text-white shadow-lg">
                  A
                </div>

                <span className="text-xl font-bold text-slate-900">
                  AuthFlow
                </span>
              </div>
            </div>

            {/* Header */}
            <div className="mb-8 text-center">
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Create your account
              </h1>

              <p className="mt-2 text-sm text-slate-500">
                Get started by creating your AuthFlow account.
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

            {/* Registration Form */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5"
            >

              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Full name
                </label>

                <input
                  id="fullName"
                  type="text"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(
                      event.target.value
                    );
                    clearError("fullName");
                  }}
                  placeholder="Enter your full name"
                  className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:ring-4 ${
                    errors.fullName
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                      : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />

                {errors.fullName && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="registerEmail"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email address
                </label>

                <input
                  id="registerEmail"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(
                      event.target.value
                    );
                    clearError("email");
                  }}
                  placeholder="you@example.com"
                  className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:ring-4 ${
                    errors.email
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                      : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />

                {errors.email && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Phone number
                </label>

                <input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(event) => {
                    setPhone(
                      event.target.value
                    );
                    clearError("phone");
                  }}
                  placeholder="0700000000 or +256700000000"
                  className={`w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none transition focus:ring-4 ${
                    errors.phone
                      ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                      : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                  }`}
                />

                {errors.phone && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="registerPassword"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Password
                </label>

                <div className="relative">
                  <input
                    id="registerPassword"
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
                      clearError("password");
                    }}
                    placeholder="Create a strong password"
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-20 text-sm outline-none transition focus:ring-4 ${
                      errors.password
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowPassword(
                        !showPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100"
                  >
                    {showPassword
                      ? "Hide"
                      : "Show"}
                  </button>
                </div>

                {errors.password && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.password}
                  </p>
                )}

                {password.length > 0 && (
                  <PasswordRequirements
                    password={password}
                  />
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Confirm password
                </label>

                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    value={confirmPassword}
                    onChange={(event) => {
                      setConfirmPassword(
                        event.target.value
                      );
                      clearError(
                        "confirmPassword"
                      );
                    }}
                    placeholder="Re-enter your password"
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 pr-20 text-sm outline-none transition focus:ring-4 ${
                      errors.confirmPassword
                        ? "border-red-400 focus:border-red-500 focus:ring-red-500/10"
                        : "border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/10"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(
                        !showConfirmPassword
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-sm font-medium text-slate-500 hover:bg-slate-100"
                  >
                    {showConfirmPassword
                      ? "Hide"
                      : "Show"}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-2 text-sm text-red-600">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting
                  ? "Creating account..."
                  : "Create account"}
              </button>
            </form>

            {/* Login Link */}
            <p className="mt-8 text-center text-sm text-slate-500">
  Already have an account?{" "}
  <Link
    to="/login"
    className="font-semibold text-indigo-600 hover:text-indigo-700"
  >
    Sign in
  </Link>
</p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default RegisterPage;

