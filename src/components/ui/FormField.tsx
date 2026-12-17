import type { ReactNode } from 'react';

export type HintVariant = 'default' | 'available' | 'full';

interface FormFieldProps {
  id: string;
  label: string;
  hint?: string;
  hintVariant?: HintVariant;
  error?: string;
  children: ReactNode;
}

const HINT_CLASSES: Record<HintVariant, string> = {
  default: 'field-hint',
  available: 'field-hint field-hint-available',
  full: 'field-hint field-hint-full',
};

export function FormField({
  id,
  label,
  hint,
  hintVariant = 'default',
  error,
  children,
}: FormFieldProps) {
  return (
    <div className="field">
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {hint && (
        <p id={`${id}-hint`} className={HINT_CLASSES[hintVariant]}>
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
