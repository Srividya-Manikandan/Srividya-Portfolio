import { Card } from "@/components/ui/card"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Front-End Web Development Intern",
    company: "Metatroncube Solutions",
    location: "Canada, Online",
    description: "Developed responsive web applications and implemented modern UI/UX designs.",
  },
  {
    title: "Live-in-Labs Project",
    company: "Amrita Vishwa Vidyapeetham",
    location: "Coimbatore",
    description: "Participated in community-driven projects focusing on sustainable development.",
  },
]

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-[#0d1321]/50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            Experience
          </h2>
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <Card key={index} className="p-6 card-glow bg-card border-[#2d3548]">
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-[#4f8cff]/20 to-[#8b5cf6]/20 mt-1">
                    <Briefcase className="h-5 w-5 text-[#4f8cff]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">{exp.title}</h3>
                    <p className="text-sm text-slate-400 mb-2">
                      {exp.company} • {exp.location}
                    </p>
                    <p className="text-sm text-foreground leading-relaxed">{exp.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
