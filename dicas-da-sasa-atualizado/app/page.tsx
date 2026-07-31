import { Hero } from '@/components/landing/hero'
import { Benefits } from '@/components/landing/benefits'
import { HowItWorks } from '@/components/landing/how-it-works'
import { FinalCta } from '@/components/landing/final-cta'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Benefits />
      <HowItWorks />
      <FinalCta />
    </main>
  )
}
