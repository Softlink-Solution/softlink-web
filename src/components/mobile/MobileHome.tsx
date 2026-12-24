import { CapabilitiesStrip } from '../sections/CapabilitiesStrip'
import { MobileHero } from './MobileHero'
import { MobileAbout } from './MobileAbout'
import { MobileServices } from './MobileServices'
import { MobileProducts } from './MobileProducts'
import { MobileIndustries } from './MobileIndustries'
import { MobileWhy } from './MobileWhy'
import { MobileMethodology } from './MobileMethodology'
import { MobileInsights } from './MobileInsights'
import { MobileFaq } from './MobileFaq'
import { MobileContact } from './MobileContact'

/** Dedicated mobile experience — rendered below the md breakpoint. */
export function MobileHome() {
  return (
    <>
      <MobileHero />
      <CapabilitiesStrip />
      <MobileAbout />
      <MobileServices />
      <MobileProducts />
      <MobileIndustries />
      <MobileWhy />
      <MobileMethodology />
      <MobileInsights />
      <MobileFaq />
      <MobileContact />
    </>
  )
}
