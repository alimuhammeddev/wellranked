/** A small, flat Santa hat that sits on the "W" of the logo. Decorative only. */
export default function SantaHat({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 52"
      aria-hidden="true"
      focusable="false"
      className={`santa-hat pointer-events-none ${className}`}
    >
      {/* Hat body, flopping over to the right */}
      <path
        d="M9 38 C 12 22, 22 7, 36 5 C 46 3.6, 54 9, 56 19 C 52 15, 47 14, 44 17 C 49 22, 51 30, 52 38 Z"
        fill="#c8102e"
      />
      {/* Soft shading on the fold */}
      <path
        d="M36 5 C 46 3.6, 54 9, 56 19 C 52 15, 47 14, 44 17 C 41 12, 38 8, 36 5 Z"
        fill="#9e0b24"
      />
      {/* Fur brim */}
      <rect x="4" y="35" width="52" height="12" rx="6" fill="#ffffff" />
      <rect x="4" y="35" width="52" height="12" rx="6" fill="none" stroke="#e9e5dc" strokeWidth="1.2" />
      {/* Pompom */}
      <circle cx="56" cy="21" r="6.5" fill="#ffffff" />
      <circle cx="56" cy="21" r="6.5" fill="none" stroke="#e9e5dc" strokeWidth="1.2" />
    </svg>
  );
}
