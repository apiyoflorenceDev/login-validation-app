
import type { ValidationConfig } from "./types";

/**
 * Login form validation rules.
 */
export const loginValidationConfig: ValidationConfig = {
  email: [
    {
      type: "required",
      message: "Email address is required.",
    },
    {
      type: "regex",
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please enter a valid email address.",
    },
  ],

  password: [
    {
      type: "required",
      message: "Password is required.",
    },
    {
      type: "minLength",
      value: 8,
      message: "Password must be at least 8 characters.",
    },
    {
      type: "lowercase",
      message:
        "Password must contain at least one lowercase letter.",
    },
    {
      type: "uppercase",
      message:
        "Password must contain at least one uppercase letter.",
    },
    {
      type: "number",
      message:
        "Password must contain at least one number.",
    },
    {
      type: "symbol",
      message:
        "Password must contain at least one special character.",
    },
  ],
};

/**
 * Registration form validation rules.
 */
export const registrationValidationConfig: ValidationConfig = {
  fullName: [
    {
      type: "required",
      message: "Full name is required.",
    },
    {
      type: "minLength",
      value: 3,
      message:
        "Full name must be at least 3 characters.",
    },
  ],

  email: [
    {
      type: "required",
      message: "Email address is required.",
    },
    {
      type: "regex",
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message:
        "Please enter a valid email address.",
    },
  ],

  phone: [
    {
      type: "required",
      message: "Phone number is required.",
    },
    {
      type: "regex",
      value: /^(?:\+256|0)7\d{8}$/,
      message:
        "Enter a valid Ugandan phone number.",
    },
  ],

  password: [
    {
      type: "required",
      message: "Password is required.",
    },
    {
      type: "minLength",
      value: 8,
      message:
        "Password must be at least 8 characters.",
    },
    {
      type: "lowercase",
      message:
        "Password must contain at least one lowercase letter.",
    },
    {
      type: "uppercase",
      message:
        "Password must contain at least one uppercase letter.",
    },
    {
      type: "number",
      message:
        "Password must contain at least one number.",
    },
    {
      type: "symbol",
      message:
        "Password must contain at least one special character.",
    },
  ],

  confirmPassword: [
    {
      type: "required",
      message:
        "Please confirm your password.",
    },
    {
      type: "matches",
      value: "password",
      message:
        "Passwords do not match.",
    },
  ],
};

/**
 * Forgot password form validation rules.
 */
export const forgotPasswordValidationConfig: ValidationConfig = {
  email: [
    {
      type: "required",
      message: "Email address is required.",
    },
    {
      type: "regex",
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message:
        "Please enter a valid email address.",
    },
  ],
};

