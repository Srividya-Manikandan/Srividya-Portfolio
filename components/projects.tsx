import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Flutter To-Do List Application",
    description: "Mobile productivity app with offline task storage",
    tech: ["Flutter", "Dart"],
    github: "https://github.com/Srividya-Manikandan/Flutter_todo",
  },
  {
    title: "Gyroscope-Based Movement Controller (STM32F4)",
    description: "Motion-controlled embedded system using MPU6050",
    tech: ["STM32F4", "Embedded C", "I2C"],
    github: "https://github.com/Srividya-Manikandan/Gyroscope-based-Movement-Controller-STM32F4-",
  },
  {
    title: "NFT-Based Supply Chain Management System",
    description: "Product traceability using NFT smart contracts",
    tech: ["Solidity", "Blockchain"],
    github: "https://github.com/Srividya-Manikandan/Valuecentric",
  },
  {
    title: "Fall Detection using Pose-Based Deep Learning",
    description: "Pose extraction with MediaPipe and deep models",
    tech: ["Computer Vision", "Deep Learning"],
    github: "https://github.com/Srividya-Manikandan/Fall-Detection-System",
  },
  {
    title: "Constraint-Handled Genetic Algorithm for 0–1 Knapsack",
    description: "Optimization using repair-based GA",
    tech: ["Genetic Algorithms"],
    github: "https://github.com/Srividya-Manikandan/0-1-Knapsack-GA",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.title} className="p-6 card-glow bg-card border-[#2d3548] flex flex-col">
                <h3 className="text-lg font-semibold text-foreground mb-3 text-balance">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed flex-grow">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs bg-gradient-to-r from-[#4f8cff]/10 to-[#8b5cf6]/10 border-[#4f8cff]/30"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="w-full gap-2 bg-transparent border-[#2d3548] hover:border-[#4f8cff] hover:shadow-[0_0_15px_rgba(79,140,255,0.3)] transition-all duration-300"
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-3 w-3" />
                    View on GitHub
                  </a>
                </Button>

              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
