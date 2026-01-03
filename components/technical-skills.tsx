import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Globe, Smartphone, Database, Cpu, Blocks, Brain, Sparkles } from "lucide-react"

const skillCategories = [
  {
    icon: Code2,
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "Java", "Haskell", "JavaScript", "SQL", "Solidity", "Dart"],
  },
  {
    icon: Globe,
    title: "Web Development",
    skills: ["HTML", "CSS", "Bootstrap", "React.js", "Next.js"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    skills: ["Flutter"],
  },
  {
    icon: Database,
    title: "Databases",
    skills: ["MySQL", "MongoDB"],
  },
  {
    icon: Cpu,
    title: "Embedded Systems",
    skills: ["STM32 (register-level C)", "Arduino"],
  },
  {
    icon: Blocks,
    title: "Blockchain",
    skills: ["Solidity", "Smart Contracts", "NFT-based systems"],
  },
  {
    icon: Brain,
    title: "Machine Learning & Computer Vision",
    skills: [
      "OpenCV",
      "TensorFlow",
      "PMediaPipe",
      "KNN",
      "SVM",
      "Decision Tree",
      "Random Forest",
      "Naive Bayes",
      "Logistic & Linear Regression",
    ],
  },
  {
    icon: Sparkles,
    title: "Computational Intelligence",
    skills: ["Genetic Algorithms", "Optimization Techniques"],
  },
]

export function TechnicalSkills() {
  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4 text-center section-heading tracking-tight">
              Technical Skills
            </h2>
            <div className="mt-4">
              <Badge
                variant="secondary"
                className="inline-flex items-center gap-1.5 text-sm bg-gradient-to-r from-[#4f8cff]/10 to-[#8b5cf6]/10 border-[#4f8cff]/30"
              >
                Learner & Practitioner
              </Badge>
            </div>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skillCategories.map((category) => {
              const Icon = category.icon
              return (
                <Card key={category.title} className="p-6 card-glow bg-card border-[#2d3548]">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-[#4f8cff]/20 to-[#8b5cf6]/20">
                      <Icon className="h-5 w-5 text-[#4f8cff]" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="outline"
                        className="text-xs bg-[#1a1f2e] border-[#2d3548] hover:border-[#4f8cff]/50 transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
