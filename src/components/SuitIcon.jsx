export function SuitIcon({ suit = 'spade', className = 'w-5 h-5' }) {
  switch (suit) {
    case 'heart':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2L20 12L12 22L4 12L12 2Z" />
        </svg>
      );
    case 'club':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 3a4.2 4.2 0 0 0-4.2 4.2c0 1.24.54 2.36 1.4 3.12A4.3 4.3 0 0 0 4 14.5 4.3 4.3 0 0 0 8.3 18.8c1.18 0 2.25-.48 3.03-1.25L10.2 21h3.6l-1.13-3.45a4.28 4.28 0 0 0 3.03 1.25A4.3 4.3 0 0 0 20 14.5a4.3 4.3 0 0 0-5.2-4.18A4.18 4.18 0 0 0 16.2 7.2 4.2 4.2 0 0 0 12 3z" />
        </svg>
      );
    case 'spade':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
          <path d="M12 2C12 2 4 9.2 4 14.3C4 17.3 6.3 19.5 9.1 19.5C10.5 19.5 11.4 18.9 12 18C12.6 18.9 13.5 19.5 14.9 19.5C17.7 19.5 20 17.3 20 14.3C20 9.2 12 2 12 2ZM12 17.8L9.6 22H14.4L12 17.8Z" />
        </svg>
      );
  }
}

export function ArrowRightIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function CheckCircleIcon({ className = 'w-5 h-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
