import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Shivani Sinha — UI/UX & Graphic Designer',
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
    title: 'Shivani Sinha — UI/UX & Graphic Designer',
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
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
