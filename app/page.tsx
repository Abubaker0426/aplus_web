import { pageMetadata } from '@/lib/page-metadata'
import { HomePage } from '@/features/home/home-page'
import { shop, siteOrigin } from '@/lib/shop-config'

export const metadata = pageMetadata(
  '/',
  'A-Plus Mobiles | Mobile Repair in Palayamkottai, Tirunelveli',
  'Visit A-Plus Mobiles on South Bazaar in Palayamkottai, Tirunelveli for phone repairs, accessories and pre-owned phones. Open daily from 8 am to 10 pm.',
)

const business = {
  '@context': 'https://schema.org',
  '@type': 'MobilePhoneStore',
  name: shop.name,
  alternateName: ['A+ Mobile Sales and Services', 'A Plus Mobiles', 'A+ Mobiles'],
  url: siteOrigin + '/',
  telephone: shop.phone,
  image: siteOrigin + '/images/shop-front.webp',
  sameAs: [shop.instagram],
  address: {
    '@type': 'PostalAddress',
    streetAddress: '22, South Bazaar, Palayamkottai',
    addressLocality: 'Tirunelveli',
    addressRegion: 'Tamil Nadu',
    postalCode: '627002',
    addressCountry: 'IN',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: String(shop.open).padStart(2, '0') + ':00',
    closes: String(shop.close).padStart(2, '0') + ':00',
  },
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(business).replace(/</g, '\\u003c'),
      }} />
      <HomePage />
    </>
  )
}
