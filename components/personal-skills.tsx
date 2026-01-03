import { Card } from "@/components/ui/card"
import { MessageCircle, Users, Lightbulb, Heart, Target, Sparkles } from "lucide-react"

const skills = [
  {
    icon: MessageCircle,
    title: "Strong Communication",
    description:
      "Confident public speaker with refined interpersonal skills, comfortable engaging diverse audiences and articulating complex ideas clearly.",
  },
  {
    icon: Users,
    title: "Collaborative Leadership",
    description:
      "Natural team player who fosters positive environments, values diverse perspectives, and contributes meaningfully to collective success.",
  },
  {
    icon: Lightbulb,
    title: "Creative Problem Solver",
    description:
      "Approaches challenges with innovative thinking, blending analytical rigor with creative expression through writing and visual arts.",
  },
  {
    icon: Heart,
    title: "Values-Driven Approach",
    description:
      "Grounded in strong ethical principles and spiritual awareness, maintaining integrity and discipline in both personal and professional pursuits.",
  },
  {
    icon: Target,
    title: "Growth Mindset",
    description:
      "Committed to continuous learning and self-improvement, actively seeking opportunities to expand knowledge across technical and interdisciplinary domains.",
  },
  {
    icon: Sparkles,
    title: "Impact-Oriented",
    description:
      "Passionate about leveraging technology for social good, pursuing projects that create meaningful change while balancing academic excellence.",
  },
]

export function PersonalSkills() {
  return (
    <section className="py-24 bg-[#0d1321]/50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            Personal Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon
              return (
                <Card
                  key={skill.title}
                  className="p-7 card-glow bg-card/80 backdrop-blur-sm border-2 border-[#2d3548] gradient-border section-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#4f8cff]/20 border border-[#8b5cf6]/30 mb-4 icon-hover">
                    <Icon className="h-7 w-7 text-[#8b5cf6]" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-3">{skill.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{skill.description}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
