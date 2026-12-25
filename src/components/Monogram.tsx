/** "ME" logo. The orange line and dot are the same as in the sharing images (scripts/make-share-images.mjs). */
export default function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 62 32" fill="none" strokeWidth="5" className={className} role="img" aria-label="ME">
      <path d="M1 30V2h5.5l8 12 8-12H28v28h-5V11l-8.5 12.5L6 11v19z" fill="currentColor" />
      <path d="M53 4.5H38.5v23H53" stroke="currentColor" />
      <path d="M41 16h13" stroke="hsl(var(--accent))" strokeWidth="4" />
      <circle cx="56.5" cy="16" r="4.5" fill="hsl(var(--accent))" />
    </svg>
  );
}
