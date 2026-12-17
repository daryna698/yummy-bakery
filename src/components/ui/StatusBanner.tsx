import type { ReactNode } from 'react';

export type BannerVariant = 'info' | 'success' | 'warning' | 'error';

interface StatusBannerProps {
  variant?: BannerVariant;
  title?: string;
  titleAs?: 'h1' | 'h2' | 'h3';
  message?: string;
  className?: string;
  children?: ReactNode;
}

const VARIANT_CLASSES: Record<BannerVariant, string> = {
  info: 'state-box',
  success: 'state-box state-box-success',
  warning: 'state-box state-box-warning',
  error: 'state-box state-box-error',
};

export function StatusBanner({
  variant = 'info',
  title,
  titleAs = 'h2',
  message,
  className = '',
  children,
}: StatusBannerProps) {
  const role =
    variant === 'error' || variant === 'warning'
      ? 'alert'
      : variant === 'success'
        ? 'status'
        : undefined;

  const TitleTag = titleAs;

  return (
    <div
      className={`${VARIANT_CLASSES[variant]} ${className}`.trim()}
      role={role}
      aria-live={role === 'status' ? 'polite' : undefined}
    >
      {title && <TitleTag className="banner-title">{title}</TitleTag>}
      {message && <p className="banner-text">{message}</p>}
      {children}
    </div>
  );
}
