import type { Metadata } from 'next'
import { business, services } from './data/business'
import './globals.css'

const title = 'Premier Laundrette & Dry Cleaning | Osterley, Isleworth'
const description =
  'Laundrette, dry cleaning and in-house tailoring on Thornbury Road, Osterley. Service washes, shirts, leather and alterations. Open 7 days. Rated 5.0 on Google.'

/**
 * Absolute base for OG/Twitter image URLs. Vercel injects the production domain at
 * build time, so this resolves correctly without hard-coding a domain that changes
 * the moment the client points their own at it.
 */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ? process.env.NEXT_PUBLIC_SITE_URL
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_GB',
    siteName: business.name,
    images: [{ url: '/photos/storefront.jpg', width: 1200, height: 900, alt: business.name }],
  },
  twitter: { card: 'summary_large_image', title, description },
}

/**
 * LocalBusiness schema. This is what earns the rich result in Google — the thing
 * that actually moves review volume, which is the whole point of the site.
 *
 * `aggregateRating` mirrors the verified Google figures in data/business.ts and
 * nothing else. If those change, change them there.
 */
const schema = {
  '@context': 'https://schema.org',
  '@type': 'DryCleaningOrLaundry',
  name: business.name,
  description,
  telephone: '+442085603120',
  email: business.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.line1,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postcode,
    addressCountry: business.address.country,
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: business.geo.lat,
    longitude: business.geo.lng,
  },
  hasMap: business.googleMapsUrl,
  image: ['/photos/storefront.jpg', '/photos/drycleaning-counter.jpg'],
  priceRange: '££',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '09:00',
      closes: '19:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Sunday',
      opens: '10:00',
      closes: '17:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: business.rating,
    reviewCount: business.reviewCount,
    bestRating: 5,
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: services.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: s.name, description: s.desc },
    })),
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="theme-color" content="#241C17" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
