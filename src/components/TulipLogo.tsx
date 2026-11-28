interface TulipLogoProps {
  className?: string;
}

export function TulipLogo({ className = 'h-9 w-9' }: TulipLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" fill="#FFFFFF" stroke="#0E2A47" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="#FFFBEB" />
      <path
        d="M32 10L35 17L42 14L39 21L47 22L41 27L46 33H18L23 27L17 22L25 21L22 14L29 17L32 10Z"
        fill="#F59E0B"
        opacity="0.28"
      />
      <path
        d="M32 16C27 21 25 26.5 27 32.5C28.5 36.2 32 38 32 38C32 38 35.5 36.2 37 32.5C39 26.5 37 21 32 16Z"
        fill="#E11D48"
      />
      <path
        d="M23 23C22 29.5 24.5 35 30.5 38C28.5 33.5 27.5 28.5 23 23Z"
        fill="#F59E0B"
      />
      <path
        d="M41 23C42 29.5 39.5 35 33.5 38C35.5 33.5 36.5 28.5 41 23Z"
        fill="#F59E0B"
      />
      <path
        d="M32 38V50"
        stroke="#0F766E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 47C26.5 46.5 22.5 43.5 21 39C25.8 39.5 29.8 42.2 32 47Z"
        fill="#0F766E"
      />
      <path
        d="M32 47C37.5 46.5 41.5 43.5 43 39C38.2 39.5 34.2 42.2 32 47Z"
        fill="#14B8A6"
      />
    </svg>
  );
}
