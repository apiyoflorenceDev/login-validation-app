
import type {
  ValidationConfig,
  ValidationErrors,
  ValidationRule,
} from "./types";

/**
 * Validates a complete form based on
 * the provided validation configuration.
 */
export function validateForm(
  formData: Record<string, string>,
  validationConfig: ValidationConfig
): ValidationErrors {
  const errors: ValidationErrors = {};

  Object.entries(validationConfig).forEach(
    ([fieldName, rules]) => {
      const value = formData[fieldName]?.trim() ?? "";

      for (const rule of rules) {
        const error = validateRule(
          value,
          rule,
          formData
        );

        if (error) {
          errors[fieldName] = error;
          break;
        }
      }
    }
  );

  return errors;
}

/**
 * Validates one field against one validation rule.
 */
function validateRule(
  value: string,
  rule: ValidationRule,
  formData: Record<string, string>
): string | null {
  switch (rule.type) {

    /**
     * Required field validation
     */
    case "required":
      if (!value) {
        return rule.message;
      }
      break;

    /**
     * Minimum length validation
     */
    case "minLength":
      if (
        typeof rule.value === "number" &&
        value.length < rule.value
      ) {
        return rule.message;
      }
      break;

    /**
     * Regex validation
     */
    case "regex":
      if (
        rule.value instanceof RegExp &&
        !rule.value.test(value)
      ) {
        return rule.message;
      }
      break;

    /**
     * Lowercase letter validation
     */
    case "lowercase":
      if (!/[a-z]/.test(value)) {
        return rule.message;
      }
      break;

    /**
     * Uppercase letter validation
     */
    case "uppercase":
      if (!/[A-Z]/.test(value)) {
        return rule.message;
      }
      break;

    /**
     * Number validation
     */
    case "number":
      if (!/[0-9]/.test(value)) {
        return rule.message;
      }
      break;

    /**
     * Special character validation
     */
    case "symbol":
      if (
        !/[!@#$%^&*(),.?":{}|<>_\-\\[\]/`~';+=]/.test(
          value
        )
      ) {
        return rule.message;
      }
      break;

    /**
     * Match another field
     *
     * Example:
     * confirmPassword must match password
     */
    case "matches":
      if (
        typeof rule.value === "string" &&
        value !== formData[rule.value]
      ) {
        return rule.message;
      }
      break;

    default:
      return null;
  }

  return null;
}

