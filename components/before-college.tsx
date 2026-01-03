import { Card } from "@/components/ui/card"
import { GraduationCap, Users, Sparkles } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "Academic Excellence",
    description:
      "Strong academic foundation from CBSE curriculum with consistent excellence in academics and competitions.",
  },
  {
    icon: Users,
    title: "Leadership & Communication",
    description:
      "Active involvement in public speaking, writing, and creative activities, fostering strong communication and critical thinking skills.",
  },
  {
    icon: Sparkles,
    title: "Early Tech Interest",
    description:
      "Early interest in technology and problem-solving, which laid the groundwork for pursuing Computer Science.",
  },
]

export function BeforeCollege() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            Before College
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon
              return (
                <Card
                  key={highlight.title}
                  className="p-7 bg-card/80 backdrop-blur-sm border-2 border-[#2d3548] hover:border-[#4f8cff] transition-all duration-300 card-glow gradient-border section-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#4f8cff]/20 to-[#8b5cf6]/20 border border-[#4f8cff]/30 mb-4 icon-hover">
                    <Icon className="h-7 w-7 text-[#4f8cff]" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{highlight.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{highlight.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
