/**
 * Hand-drawn line icons, one per service. Stroke-only, `currentColor`, single weight —
 * so they read as one drawn set rather than clipart. No emoji anywhere on this site.
 */

type Props = { className?: string }

const base = {
  width: 40,
  height: 40,
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.25,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
  focusable: 'false' as const,
}

/** Suit jacket with lapels — dry cleaning. */
export function IconDryCleaning(p: Props) {
  return (
    <svg {...base} {...p}>
      <path d="M18 9l6 5 6-5" />
      <path d="M18 9l-6 3.5a3 3 0 0 0-1.5 2.6V39a2 2 0 0 0 2 2h7V22z" />
      <path d="M30 9l6 3.5a3 3 0 0 1 1.5 2.6V39a2 2 0 0 1-2 2h-7V22z" />
      <path d="M24 14v9" />
      <circle cx="24" cy="30" r="1" />
      <circle cx="24" cy="35" r="1" />
    </svg>
  )
}

/** Drum with the classic porthole ring — laundry & service wash. */
export function IconLaundry(p: Props) {
  return (
    <svg {...base} {...p}>
      <rect x="9" y="7" width="30" height="34" rx="3" />
      <path d="M9 15h30" />
      <circle cx="14.5" cy="11" r="1" />
      <circle cx="20" cy="11" r="1" />
      <circle cx="24" cy="28" r="9" />
      <circle cx="24" cy="28" r="6" />
      <path d="M18.6 25.5c2 1.6 3.6 1.6 5.4 0s3.4-1.6 5.4 0" />
    </svg>
  )
}

/** Needle threading through cloth — tailoring & alterations. */
export function IconTailoring(p: Props) {
  return (
    <svg {...base} {...p}>
      <path d="M38 10 16 32" />
      <path d="m14 34-2.5 5.5L17 37z" />
      <circle cx="37" cy="11" r="2.4" />
      <path d="M32 15c-4.5-1.5-8 .5-8 4s3.5 5.5 8 4" />
      <path d="M10 22h9" />
      <path d="M10 27h5" />
    </svg>
  )
}

/** Shirt with collar and placket — shirt service. */
export function IconShirt(p: Props) {
  return (
    <svg {...base} {...p}>
      <path d="M19 8h10l7 4a2.5 2.5 0 0 1 1.3 2.2V20a2 2 0 0 1-2 2h-3v16a2 2 0 0 1-2 2H17a2 2 0 0 1-2-2V22h-3a2 2 0 0 1-2-2v-5.8A2.5 2.5 0 0 1 11.3 12z" />
      <path d="M19 8l5 6 5-6" />
      <path d="M24 14v26" />
      <circle cx="24" cy="24" r="0.9" />
      <circle cx="24" cy="31" r="0.9" />
    </svg>
  )
}

/** Biker jacket silhouette with an asymmetric zip — leather & suede. */
export function IconLeather(p: Props) {
  return (
    <svg {...base} {...p}>
      <path d="M18 9l-7 4a3 3 0 0 0-1.5 2.6V38a2 2 0 0 0 2 2h5" />
      <path d="M30 9l7 4a3 3 0 0 1 1.5 2.6V38a2 2 0 0 1-2 2h-5" />
      <path d="M18 9l6 6 6-6" />
      <path d="M16.5 40V17l6-3" />
      <path d="M31.5 40V17l-6-3" />
      <path d="M26.5 18v22" />
      <path d="M13 24h-2.5M35 24h2.5" />
    </svg>
  )
}

/** Folded duvet and pillow — household & linen. */
export function IconHousehold(p: Props) {
  return (
    <svg {...base} {...p}>
      <rect x="7" y="14" width="34" height="20" rx="3" />
      <path d="M7 22h34" />
      <path d="M13 22v-8M35 22v-8" />
      <rect x="11" y="25.5" width="12" height="5" rx="2" />
      <path d="M10 38h28" />
    </svg>
  )
}

export const serviceIcons = {
  'dry-cleaning': IconDryCleaning,
  laundry: IconLaundry,
  tailoring: IconTailoring,
  shirts: IconShirt,
  leather: IconLeather,
  household: IconHousehold,
} as const
