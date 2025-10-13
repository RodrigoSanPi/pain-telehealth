import { MessageSquare, Lightbulb, TrendingUp } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    title: "Describe",
    description:
      "Share your pain symptoms, triggers, and daily experiences with our AI assistant in natural conversation.",
  },
  {
    icon: Lightbulb,
    title: "Learn",
    description:
      "Receive personalized insights, evidence-based strategies, and treatment recommendations tailored to your needs.",
  },
  {
    icon: TrendingUp,
    title: "Track",
    description:
      "Monitor your progress over time with detailed analytics and adjust your pain management plan accordingly.",
  },
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="container mx-auto py-24 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-5xl text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">How It Works</h2>
        <p className="text-lg text-muted-foreground text-pretty">Three simple steps to better pain management</p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((step, index) => (
          <div key={step.title} className="relative">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary text-primary-foreground font-bold text-xl">
                {index + 1}
              </div>
              <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
                <step.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
              <p className="text-muted-foreground text-pretty">{step.description}</p>
            </div>
            {index < steps.length - 1 && (
              <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
