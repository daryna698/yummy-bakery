interface BakeryLogoProps {
  size?: number;
}

export function BakeryLogo({ size = 44 }: BakeryLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="32"
        cy="32"
        r="31"
        fill="#D7EFFA"
        stroke="#111827"
        strokeWidth="2"
      />
      <ellipse
        cx="32"
        cy="46"
        rx="20"
        ry="6"
        stroke="#111827"
        strokeWidth="2.5"
      />
      <rect
        x="18"
        y="31"
        width="28"
        height="13"
        rx="3"
        fill="#FFF"
        stroke="#111827"
        strokeWidth="2.5"
      />
      <rect
        x="22"
        y="20"
        width="20"
        height="11"
        rx="3"
        fill="#FFF"
        stroke="#111827"
        strokeWidth="2.5"
      />
      <path
        d="M22 25c3 3 5-3 8 0s5-3 8 0 4-2 4-2"
        stroke="#111827"
        strokeWidth="2"
      />
      <path
        d="M18 37c4 3 6-3 10 0s6-3 10 0 8-2 8-2"
        stroke="#111827"
        strokeWidth="2"
      />
    </svg>
  );
}
