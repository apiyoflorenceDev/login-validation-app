
interface PasswordRequirementsProps {
  password: string;
}

function PasswordRequirements({
  password,
}: PasswordRequirementsProps) {
  const requirements = [
    {
      label: "At least 8 characters",
      valid: password.length >= 8,
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(password),
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(password),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(password),
    },
    {
      label: "One special character",
      valid: /[!@#$%^&*(),.?":{}|<>_\-\\[\]/`~';+=]/.test(password),
    },
  ];

  return (
    <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
      <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
        Password requirements
      </p>

      <div className="space-y-2">
        {requirements.map((requirement) => (
          <div
            key={requirement.label}
            className="flex items-center gap-2"
          >
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${
                requirement.valid
                  ? "bg-green-100 text-green-600"
                  : "bg-slate-200 text-slate-400"
              }`}
            >
              {requirement.valid ? "✓" : "•"}
            </span>

            <span
              className={`text-sm ${
                requirement.valid
                  ? "text-green-700"
                  : "text-slate-500"
              }`}
            >
              {requirement.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PasswordRequirements;

