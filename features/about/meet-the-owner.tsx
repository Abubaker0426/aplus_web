import Image from 'next/image'
import { SectionHeading, width } from '@/components/common/section-heading'
import { about } from './data/about'

export function MeetTheOwner() {
  const { owner } = about
  if (!owner) return null
  return (
    <section data-reveal className={width + ' flex flex-col items-center gap-8 section-space md:flex-row lg:gap-16'}>
      {owner.photo && <Image src={owner.photo} alt={owner.name} width={400} height={450} className="w-full max-w-sm rounded-3xl md:w-2/5" />}
      <div>
        <SectionHeading label="Meet the owner" title={owner.name} />
        <p data-motion-item className="mt-5 max-w-xl text-lg leading-relaxed text-body">{owner.introduction}</p>
      </div>
    </section>
  )
}
