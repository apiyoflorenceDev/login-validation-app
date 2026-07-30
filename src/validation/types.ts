
export type ValidationRuleType =
  | "required"
  | "minLength"
  | "regex"
  | "lowercase"
  | "uppercase"
  | "number"
  | "symbol"
  | "matches";

export interface ValidationRule {
  type: ValidationRuleType;
  value?: number | RegExp | string;

  message: string;
}

export interface ValidationConfig {
  [fieldName: string]: ValidationRule[];
}

export interface ValidationErrors {
  [fieldName: string]: string;
}

