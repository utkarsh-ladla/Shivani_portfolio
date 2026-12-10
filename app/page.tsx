import { SiteNav } from '@/components/site-nav'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { SelectedWork } from '@/components/selected-work'
import { Expertise } from '@/components/expertise'
import { Journey } from '@/components/journey'
import { Toolkit } from '@/components/toolkit'
import { Process } from '@/components/process'
import { Contact } from '@/components/contact'
import { SiteFooter } from '@/components/site-footer'
import { ScrollProgress } from '@/components/scroll-progress'

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <SiteNav />
      <main>
        <Hero />
        <About />
        <SelectedWork />
        <Expertise />
        <Journey />
        <Toolkit />
        <Process />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
