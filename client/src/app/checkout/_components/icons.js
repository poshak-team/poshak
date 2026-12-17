/*  icons for the checkout flow (server-safe: no hooks, no browser APIs). */

export function ArrowIcon({ direction = "right", className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {direction === "right" ? <path d="M4 12h16m-6-6 6 6-6 6" /> : <path d="M20 12H4m6-6-6 6 6 6" />}
    </svg>
  );
}

export function CaretIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 10 6" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M0 0h10L5 6z" />
    </svg>
  );
}

export function ShieldCheckIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2.5 4.5 5.4v5.9c0 4.7 3.1 8.8 7.5 10.2 4.4-1.4 7.5-5.5 7.5-10.2V5.4L12 2.5Z" />
      <path d="m8.6 11.8 2.5 2.5 4.4-4.5" strokeWidth="2.4" />
    </svg>
  );
}

export function TruckOutlineIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 26 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M1.5 2h15v12.5h-15zM16.5 6.5h4.2l3.8 4v4h-8" />
      <circle cx="7" cy="15.5" r="2.4" fill="#D1D5DB" />
      <circle cx="19" cy="15.5" r="2.4" fill="#D1D5DB" />
    </svg>
  );
}

export function WarningIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 3.8 29 27.2H3L16 3.8Z" />
      <path d="M16 12.5v7" />
      <path d="M16 23.2v.1" strokeWidth="3" />
    </svg>
  );
}

export function CloseIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M4 4l16 16M20 4 4 20" />
    </svg>
  );
}