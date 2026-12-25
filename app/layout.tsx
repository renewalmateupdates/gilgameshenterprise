import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Analytics } from '@vercel/analytics/next'
import EmberField from '@/components/EmberField'
import './globals.css'

// Google's own Latin files, kept here: a build that fetches them fails when Google answers in a
// shape this Next.js can't read. One file holds every weight. Licenses are beside them.
const outfit = localFont({
  src:          [{ path: './fonts/Outfit-latin.woff2', weight: '400 900', style: 'normal' }],
  variable:     '--font-outfit',
  display:      'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})

const dmSans = localFont({
  src:          [{ path: './fonts/DMSans-latin.woff2', weight: '400 600', style: 'normal' }],
  variable:     '--font-dm-sans',
  display:      'swap',
  declarations: [{ prop: 'unicode-range', value: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }],
})

export const metadata: Metadata = {
  title: 'Gilgamesh Enterprise LLC — Building the Empire',
  description:
    'Gilgamesh Enterprise is a Wyoming LLC building ventures that tear down paywalls and gatekeeping. Home of SocialMate, RenewalMate, The Sacred Shelves and more.',
  keywords: ['Gilgamesh Enterprise', 'Joshua Bostic', 'SocialMate', 'RenewalMate', 'The Sacred Shelves', 'Wyoming LLC'],
  openGraph: {
    title:       'Gilgamesh Enterprise LLC',
    description: 'Building ventures that tear down paywalls and gatekeeping.',
    url:         'https://www.gilgameshenterprise.com',
    siteName:    'Gilgamesh Enterprise',
    type:        'website',
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Gilgamesh Enterprise LLC',
    description: 'Building ventures that tear down paywalls and gatekeeping.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${dmSans.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-ink text-ash font-body">
        <EmberField />
        <div className="relative flex flex-col min-h-full" style={{ zIndex: 1 }}>
          {children}
        </div>
        {process.env.WORKERS_CI !== '1' && <Analytics />}
      </body>
    </html>
  )
}
