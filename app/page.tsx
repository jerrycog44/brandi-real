import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { Workflow } from '@/components/site/workflow'
import { Workspace } from '@/components/site/workspace'
import { PresentationBuilder } from '@/components/site/presentation-builder'
import { Delivery } from '@/components/site/delivery'
import { Feedback } from '@/components/site/feedback'
import { Studio } from '@/components/site/studio'
import { ClosingCta, SiteFooter } from '@/components/site/closing'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Workflow />
        <Workspace />
        <PresentationBuilder />
        <Delivery />
        <Feedback />
        <Studio />
        <ClosingCta />
      </main>
      <SiteFooter />
    </>
  )
}
