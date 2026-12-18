import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import './globals.css'

const dmSans = localFont({
  src: './fonts/dm-sans/dm-sans-latin-wght-normal.woff2',
  weight: '100 1000',
  variable: '--font-dm-sans',
  display: 'swap',
})

const bricolage = localFont({
  src: './fonts/bricolage-grotesque/bricolage-grotesque-latin-wght-normal.woff2',
  weight: '200 800',
  variable: '--font-bricolage',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'A-Plus Mobiles | Local Mobile Repairs, Accessories & Pre-Loved Phones',
  description: 'Expert mobile repairs, genuine accessories and quality-tested pre-loved phones, with fast local service and honest pricing at A-Plus Mobiles.',
  verification: { google: '2P9GSodbuYoO6UxSCvXzNd6XfVwg-8-bViMULT8KPo4' },
  icons: {
    icon: [
      {
        url: '/iconblue.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icondark.png',
        media: '(prefers-color-scheme: dark)',
      },
    ],
    apple: '/icondark.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8fafc',
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${bricolage.variable}`}>
      <body className="font-sans antialiased">
        <Navbar />
        {children}
        <Footer />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
