import { Brain, Database, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const features = [
  {
    icon: Brain,
    title: "Rule-Based Engine",
    description:
      "Intelligent decision-making powered by clinical protocols and evidence-based guidelines for accurate pain assessment.",
  },
  {
    icon: Database,
    title: "Gemini RAG Intelligence",
    description:
      "Advanced AI retrieval system that learns from vast medical knowledge bases to provide personalized recommendations.",
  },
  {
    icon: Shield,
    title: "Secure Data Storage",
    description:
      "HIPAA-compliant infrastructure ensuring your health data remains private, encrypted, and fully protected.",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="container mx-auto py-24 md:py-32">
      <div className="mx-auto max-w-5xl text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
          Powerful Features for Better Care
        </h2>
        <p className="text-lg text-muted-foreground text-pretty">
          Built on cutting-edge AI technology and clinical expertise
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title} className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
            <CardHeader>
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
