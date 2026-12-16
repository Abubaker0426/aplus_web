import { ImageGallery } from '@/components/common/image-gallery'
import { SectionHeading, width } from '@/components/common/section-heading'
import { about } from './data/about'

export function ShopGallery() {
  if (!about.photos.length) return null
  return (
    <section data-reveal id="shop-gallery" className={width + ' scroll-mt-24 section-space'}>
      <SectionHeading label="Shop gallery" title="Inside A-Plus" />
      <ImageGallery label="Inside A-Plus" photos={about.photos} />
    </section>
  )
}
