import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { DM_Sans, Syne, Outfit, Dancing_Script } from 'next/font/google'
import './globals.css'

// Body text — clean, humanist, highly readable
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

// Display / headings — geometric, ultra-bold, editorial
const syne = Syne({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

// Nav / UI labels — modern grotesque
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-ui',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

// Signature / logo — elegant cursive handwriting
const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-signature',
  display: 'swap',
  weight: ['600', '700'],
})

export const metadata: Metadata = {
  title: 'Shivani Sinha - UI/UX & Graphic Designer',
  description:
    'Portfolio of Shivani Sinha, a UI/UX and Graphic Designer with 4+ years of experience crafting intuitive interfaces, websites, dashboards, and impactful visual identities.',
  keywords: [
    'Shivani Sinha',
    'UI/UX Designer',
    'Graphic Designer',
    'Product Design',
    'Figma',
    'Portfolio',
    'Web Design',
  ],
  authors: [{ name: 'Shivani Sinha' }],
  openGraph: {
    title: 'Shivani Sinha -UI/UX & Graphic Designer',
    description: 'Designing digital experiences that inspire.',
    type: 'website',
    images: ['/profile/home_img.jpeg'],
  },
  generator: 'v0.app',
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f6f5f2',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable} ${outfit.variable} ${dancingScript.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
