export function BrandLogo({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#062010" />
      <path
        d="M20 7.5C14.5 11.5 11.5 17 11.5 22.2C11.5 27.1 15.3 31 20 31C24.7 31 28.5 27.1 28.5 22.2C28.5 17 25.5 11.5 20 7.5Z"
        stroke="#f2be71"
        strokeWidth="1.6"
        fill="#1c3524"
      />
      <path
        d="M20 11.5V31M20 18L25 14.5M20 22.5L15 19M20 26L25 22.5"
        stroke="#ffddb1"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="20" cy="33.5" r="1.4" fill="#99461c" />
    </svg>
  );
}
