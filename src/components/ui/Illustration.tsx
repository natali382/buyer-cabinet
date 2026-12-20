/** Иллюстрация «открытая коробка с конфетти» для пустых состояний. Чистый SVG, цвета из палитры. */
export function EmptyBoxIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 120" className={className} aria-hidden="true">
      <ellipse cx="80" cy="108" rx="46" ry="6" fill="var(--color-brand-100)" />
      {/* конфетти */}
      <circle cx="34" cy="30" r="5" fill="var(--color-sun-300)" />
      <circle cx="128" cy="22" r="4" fill="var(--color-pink-300)" />
      <rect
        x="116"
        y="50"
        width="9"
        height="9"
        rx="2"
        transform="rotate(20 120 54)"
        fill="var(--color-mint-300)"
      />
      <rect
        x="24"
        y="58"
        width="8"
        height="8"
        rx="2"
        transform="rotate(-15 28 62)"
        fill="var(--color-sky-300)"
      />
      <path d="M58 14l4 8 8 1-6 5 2 8-8-4-7 4 1-8-6-5 8-1z" fill="var(--color-peach-300)" />
      {/* коробка */}
      <path d="M44 56l36-14 36 14-36 14z" fill="var(--color-brand-300)" />
      <path d="M44 56v36l36 14V70z" fill="var(--color-brand-600)" />
      <path d="M116 56v36l-36 14V70z" fill="var(--color-brand-500)" />
      {/* клапаны */}
      <path d="M44 56l-14-12 36-12 14 10z" fill="var(--color-brand-200)" />
      <path d="M116 56l14-12-36-12-14 10z" fill="var(--color-brand-200)" />
      {/* наклейка */}
      <rect
        x="90"
        y="78"
        width="16"
        height="10"
        rx="2"
        transform="skewY(-21)"
        fill="var(--color-sun-300)"
      />
    </svg>
  )
}
