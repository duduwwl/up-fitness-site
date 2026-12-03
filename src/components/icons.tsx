import Image from "next/image";
import { asset } from "@/lib/base-path";

/** Diagonal arrow for external and forward links. Decorative: the link text carries the meaning. */
export function ArrowIcon() {
  return (
    <svg className="arrow-icon" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Simplified UP mark: the U whose left stem rises into the arrow, then the P. */
export function UpMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 40" aria-hidden="true" focusable="false">
      <path d="M8 0 16 9h-5v20a5 5 0 0 0 10 0V12h6v17a11 11 0 0 1-22 0V9H0Z" fill="currentColor" />
      <path d="M32 12h12a9 9 0 0 1 0 18h-6v10h-6Zm6 6v6h6a3 3 0 0 0 0-6Z" fill="currentColor" />
    </svg>
  );
}

/** The "UP" exactly as drawn in the logo, arrow and all, traced from the brand mark. */
export function UpLogotype({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 76.17" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M39.62 0L39.92 0L43.1 4.47L43.89 5.26L52.43 17.58L52.43 17.97L52.04 18.17L47.47 18.07L46.97 18.47L46.97 55.71L46.57 57.4L46.47 59.38L46.08 60.18L45.48 62.76L44.99 64.15L43.4 67.13L41.91 69.12L39.92 71.1L37.14 73.09L33.86 74.68L33.37 74.68L32.87 75.07L31.88 75.17L30.59 75.67L29.49 75.67L29 75.97L27.21 76.17L19.56 76.17L14.4 75.17L11.92 74.18L9.04 72.59L7.05 71.1L5.76 69.81L3.97 67.73L2.38 65.14L0.89 61.17L0.89 60.48L0.4 59.09L0.1 54.72L0.1 18.67L0.3 18.47L14.1 18.47L14.2 55.81L14.8 58.39L16.19 60.77L17.58 62.16L19.76 63.36L21.85 63.85L25.62 63.85L26.71 63.36L27.61 63.26L29.29 62.36L31.18 60.38L32.17 58.69L32.17 57.99L32.67 56.9L32.77 19.17L32.37 18.67L31.98 18.57L26.91 18.57L26.61 18.37L26.61 18.07ZM57.3 18.37L83.32 18.67L85.3 19.17L86.2 19.17L88.48 19.86L92.45 21.85L93.55 22.64L96.13 25.22L97.62 27.31L99.01 30.49L99.21 31.98L99.6 32.67L99.7 34.56L100 35.25L100 39.52L99.11 44.09L98.11 46.67L97.12 48.26L96.03 49.75L94.04 51.74L90.07 54.32L85.7 55.81L82.82 56.31L71.2 56.31L70.8 56.6L70.8 75.47L70.61 75.67L57 75.57L57 18.67ZM71.3 30.09L77.66 30.09L80.64 30.59L83.12 31.68L84.51 32.77L85.7 34.66L86.2 36.74L86.1 39.23L85.7 40.52L84.71 42.2L83.22 43.4L81.03 44.39L78.25 44.89L71.2 44.89L71 44.69L70.9 30.59Z"
      />
    </svg>
  );
}

/** Wordmark used in the header: mark + "UP Fitness" text for screen readers. */
export function Logo() {
  return (
    <span className="logo">
      <span className="logo-disc">
        <Image src={asset("/images/instagram-logo.webp")} width={40} height={40} alt="" style={{ borderRadius: "50%" }} />
      </span>
      <span className="logo-text" translate="no">
        UP <span>Fitness</span>
      </span>
    </span>
  );
}

