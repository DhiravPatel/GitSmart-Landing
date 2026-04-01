import { Header } from "@/components/header"
import { HeroSection } from "@/components/sections/hero"
import { ProblemSection } from "@/components/sections/problem"
import { SolutionSection } from "@/components/sections/solution"
import { FeaturesSection } from "@/components/sections/features"
import { DemoSection } from "@/components/sections/demo"
import { CLIUsageSection } from "@/components/sections/cli-usage"
import { DocsSection } from "@/components/sections/docs"
import { TestimonialsSection } from "@/components/sections/testimonials"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <DemoSection />
      <CLIUsageSection />
      <DocsSection />
      <TestimonialsSection />
      <Footer />
    </main>
  )
}
