/**
 * Single source of truth for Premier Laundrette.
 *
 * EVERY value here is verified against a named source. Nothing is estimated,
 * rounded up, or inferred. If a fact isn't in this file, it does not go on the site.
 *
 * Sources (checked 2026-08-11):
 *  [shopfront]  Google Business photo of the shop fascia + window graphics
 *  [card]       Google Business photo of the business card / hours notice
 *  [counter]    Google Business photo of the in-store service boards
 *  [google]     Google knowledge panel / Maps listing
 */

export const business = {
  // [shopfront] the fascia reads "PREMIER LAUNDRETTE & DRY CLEANING"
  name: 'Premier Laundrette & Dry Cleaning',
  shortName: 'Premier Laundrette',

  // [shopfront] + [card]
  phone: '020 8560 3120',
  phoneHref: 'tel:+442085603120',
  mobile: '07399 567220', // [shopfront] window graphic
  mobileHref: 'tel:+447399567220',

  /**
   * E.164, no '+' and no trunk '0' — that's the only form wa.me accepts.
   *
   * This points at the shop MOBILE, not the landline. 020 8560 3120 cannot receive
   * WhatsApp unless it has been registered as a WhatsApp Business account via voice
   * verification; an unregistered number makes the link dead-end on "the phone number
   * shared via link is not on WhatsApp". The mobile on the shopfront is the number a
   * customer can actually message.
   *
   * If the shop confirms a different WhatsApp number, change this one value.
   */
  whatsapp: '447399567220',
  email: 'premierlaundrette@gmail.com', // [card] + [shopfront]

  address: {
    line1: '161a Thornbury Road',
    locality: 'Osterley, Isleworth',
    region: 'Middlesex',
    postcode: 'TW7 4QG',
    country: 'GB',
  },

  // [google] knowledge panel — 5.0 average across 10 reviews, read off the live
  // Maps listing on 2026-08-11. Small, but true; growing it is the point of the site.
  rating: 5.0,
  reviewCount: 10,
  ratingSource: 'Google',

  // [google] Osterley Underground is ~0.13 miles away
  nearestStation: 'Osterley',

  // [card] Mon–Sat 9am–7pm · Sun 10am–5pm · Bank Holidays closed
  hours: [
    { day: 'Monday', open: '09:00', close: '19:00' },
    { day: 'Tuesday', open: '09:00', close: '19:00' },
    { day: 'Wednesday', open: '09:00', close: '19:00' },
    { day: 'Thursday', open: '09:00', close: '19:00' },
    { day: 'Friday', open: '09:00', close: '19:00' },
    { day: 'Saturday', open: '09:00', close: '19:00' },
    { day: 'Sunday', open: '10:00', close: '17:00' },
  ],
  holidayNote: 'Closed on all bank holidays',

  // [shopfront] "COLLECTION & DELIVERY" · "OPEN 7 DAYS"
  openSevenDays: true,
  collectionAndDelivery: true,

  // [google] real coordinates and CID pulled from the live Maps listing.
  geo: { lat: 51.4827793, lng: -0.3475862 },
  cid: '12786828668304621347',

  ftid: '0x48760db0fb3d5eff:0xb173f0ed2213ff23',

  // Both verified HTTP 200 and opened in a real browser. The `writereview` deep link
  // was tried with both a CID (400) and an ftid (400) and neither resolves, so we send
  // people to the listing — where "Write a review" is one tap away — rather than ship
  // a link that dumps them on a search results page.
  googleMapsUrl: 'https://www.google.com/maps?cid=12786828668304621347',
  googleReviewUrl: 'https://www.google.com/maps?cid=12786828668304621347',
} as const

/**
 * Hero review badges.
 *
 * ONE ENTRY PER PLATFORM THE BUSINESS IS ACTUALLY ON. Checked 2026-08-11:
 *  - Google      ✅ 5.0 from 10 reviews, read off the live listing.
 *  - Trustpilot  ❌ no profile found. Badge withheld.
 *  - Facebook    ❌ no page found. Badge withheld.
 *  - Yell        ⚠️ a SERP snippet showed 5.0(46) but the listing is behind
 *                   Cloudflare bot protection and could not be confirmed. Withheld.
 *
 * Add a badge here the moment a profile is verified — not before.
 */
export const reviewBadges = [
  {
    platform: 'google' as const,
    label: 'Google',
    rating: business.rating,
    count: business.reviewCount,
    href: business.googleMapsUrl,
  },
]

/**
 * Real Google reviews, read off the live listing on 2026-08-11 via the browser.
 * Verbatim — not paraphrased, not composed. If a review isn't on the listing,
 * it does not appear here.
 */
export const reviews = [
  {
    name: 'Hina Muzaffar',
    when: 'a month ago',
    stars: 5,
    text: "I couldn't be happier with this place! The dry cleaning is always spotless, and the tailoring is fantastic. Everyone is kind, professional, and genuinely cares about the quality of their work. Even though it's far from where I live, I'm more than happy to make the trip because I know I'll always get the best service. I highly recommend them!",
  },
  {
    name: 'Spencer Dunlavy',
    when: '2 months ago',
    stars: 5,
    text: 'I have been using this launderette for 15 years now — always very helpful and polite service. Also used the dry cleaning, and there is an alterations service in the shop which the owner is very skilled at. Always a happy smile when I go there, and knows the locals very well.',
  },
  {
    name: 'Mr Wasi',
    when: '5 months ago',
    stars: 5,
    text: "I've been coming here for months and the service is always top-notch. My clothes come back crisp, smelling fresh, and perfectly pressed every single time. The staff is incredibly friendly and remembers my name — it's those small personal touches that make this the best spot in town. Highly recommend!",
  },
] as const

/**
 * Services — every one of these is on the shop's own signage.
 * [shopfront] window graphics · [counter] in-store service boards.
 */
export const services = [
  {
    slug: 'dry-cleaning',
    name: 'Dry Cleaning',
    desc: 'Suits, coats, dresses, silks and delicates cleaned and hand-finished. Express service available.',
    tag: 'Express available',
  },
  {
    slug: 'laundry',
    name: 'Laundry & Service Wash',
    desc: 'Drop your load off and collect it washed, dried and neatly folded. Self-service machines are here too.',
    tag: 'Same day',
  },
  {
    slug: 'tailoring',
    name: 'Tailoring & Alterations',
    desc: 'Hemming, taking in, zips, linings and repairs — from a trouser turn-up to bridal and formal wear.',
    tag: 'In house',
  },
  {
    slug: 'shirts',
    name: 'Shirt Service Deluxe',
    desc: 'Washed, pressed and finished on hangers or boxed. Next-day turnaround as standard.',
    tag: 'Next day',
  },
  {
    slug: 'leather',
    name: 'Leather & Suede',
    desc: 'Specialist cleaning and conditioning for leather jackets, suede and sheepskin — handled with care.',
    tag: 'Specialist',
  },
  {
    slug: 'household',
    name: 'Household & Linen',
    desc: 'Duvets, bedding, curtains, rugs and table linen, cleaned properly and returned ready to use.',
    tag: 'Bulky items',
  },
] as const

/** Photos taken from the shop's own Google Business listing. */
export const photos = [
  {
    src: '/photos/storefront.jpg',
    alt: 'The Premier Laundrette & Dry Cleaning shopfront on Thornbury Road, Isleworth',
    caption: '161a Thornbury Road',
  },
  {
    src: '/photos/drycleaning-counter.jpg',
    alt: 'Freshly dry-cleaned garments bagged on the rail behind the service counter',
    caption: 'Dry cleaning counter',
  },
  {
    src: '/photos/interior-benches.jpg',
    alt: 'Bright shop interior with washing machines, laundry baskets and wooden benches',
    caption: 'Inside the laundrette',
  },
  {
    src: '/photos/dryers-row.jpg',
    alt: 'A row of large commercial tumble dryers alongside wooden waiting benches',
    caption: 'Commercial dryers',
  },
  {
    src: '/photos/machines-washers.jpg',
    alt: 'Bank of self-service washing machines with programme panels and laundry baskets',
    caption: 'Self-service machines',
  },
] as const
