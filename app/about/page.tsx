import { pageMetadata } from '@/lib/page-metadata'
﻿import type { Metadata } from 'next'

export { AboutPage as default } from '@/features/about/about-page'

export const metadata = pageMetadata(
  '/about',
  'About A-Plus Mobiles | Palayamkottai, Tirunelveli',
  'Meet your local mobile repair shop on South Bazaar in Palayamkottai. Learn how we diagnose phone issues and what to expect when you visit.',
)
