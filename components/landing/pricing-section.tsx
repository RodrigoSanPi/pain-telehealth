import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Check } from "lucide-react"
import Link from "next/link"

const plans = [
  {
    name: "Free Trial",
    price: "$0",
    period: "14 days",
    description: "Perfect for trying out the platform",
    features: ["AI chat assistant", "Basic pain tracking", "Educational resources", "Mobile app access"],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For individuals managing chronic pain",
    features: [
      "Everything in Free Trial",
      "Advanced analytics",
      "Personalized treatment plans",
      "Priority support",
      "Export health reports",
    ],
    cta: "Get Started",
    highlighted: true,
  },
  {
    name: "Clinic Team",
    price: "$199",
    period: "per month",
    description: "For healthcare providers and clinics",
    features: [
      "Everything in Pro",
      "Multi-patient management",
      "Team collaboration tools",
      "Custom treatment protocols",
      "HIPAA compliance reports",
      "Dedicated account manager",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="container mx-auto py-24 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-5xl text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">
          Simple, Transparent Pricing
        </h2>
        <p className="text-lg text-muted-foreground text-pretty">Choose the plan that fits your needs</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 max-w-6xl mx-auto">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={`relative ${
              plan.highlighted
                ? "border-primary shadow-lg shadow-primary/20 scale-105"
                : "border-border/50 bg-card/50 backdrop-blur"
            }`}
          >
            {plan.highlighted && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-secondary text-primary-foreground text-sm font-semibold rounded-full">
                Most Popular
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-2xl">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground ml-2">/ {plan.period}</span>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" variant={plan.highlighted ? "default" : "outline"} asChild>
                <Link href="/dashboard">{plan.cta}</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  )
}
