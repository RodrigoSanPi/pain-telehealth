import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Dr. Sarah Mitchell",
    role: "Pain Management Specialist",
    content:
      "This platform has transformed how I monitor my patients between visits. The AI insights are remarkably accurate and help me make better treatment decisions.",
    rating: 5,
  },
  {
    name: "James Rodriguez",
    role: "Chronic Pain Patient",
    content:
      "After years of struggling, this AI assistant helped me understand my pain patterns and find strategies that actually work. It's like having a pain specialist available 24/7.",
    rating: 5,
  },
  {
    name: "Dr. Emily Chen",
    role: "Clinical Director",
    content:
      "The evidence-based approach and secure data handling make this an invaluable tool for our clinic. Patient outcomes have improved significantly since implementation.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="container mx-auto py-24 md:py-32">
      <div className="mx-auto max-w-5xl text-center mb-16">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl md:text-5xl mb-4">Clinical Impact</h2>
        <p className="text-lg text-muted-foreground text-pretty">Trusted by patients and healthcare professionals</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <Card key={testimonial.name} className="border-border/50 bg-card/50 backdrop-blur">
            <CardContent className="pt-6">
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-sm text-muted-foreground mb-6 text-pretty">{testimonial.content}</p>
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {testimonial.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  )
}
