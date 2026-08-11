import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Premier Laundrette & Dry Cleaning | Isleworth',
  description: 'Professional laundry and dry cleaning services in Isleworth. Quick turnaround, reliable service since established.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Crimson+Text:wght@600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
        <meta name="color-scheme" content="light dark" />
      </head>
      <body>{children}</body>
    </html>
  )
}
