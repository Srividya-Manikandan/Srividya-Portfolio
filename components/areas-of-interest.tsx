import { Brain, Eye, CircuitBoard, Blocks, TrendingUp, Globe } from "lucide-react"

const interests = [
  { icon: Brain, label: "Machine Learning & Deep Learning" },
  { icon: Eye, label: "Computer Vision" },
  { icon: CircuitBoard, label: "Theory of Computation" },
  { icon: Blocks, label: "Blockchain Technology" },
  { icon: TrendingUp, label: "Optimization & Evolutionary Algorithms" },
  { icon: Globe, label: "Full-Stack Web Development" },
]

export function AreasOfInterest() {
  return (
    <section className="py-24 bg-[#0d1321]/50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            Areas of Interest
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {interests.map((interest, index) => {
              const Icon = interest.icon
              return (
                <div
                  key={interest.label}
                  className="flex items-center gap-4 p-6 rounded-xl border-2 border-[#2d3548] bg-card/50 backdrop-blur-sm hover:bg-[#1a1f2e] hover:border-[#4f8cff] hover:shadow-[0_0_30px_rgba(79,140,255,0.3)] transition-all duration-300 gradient-border section-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#4f8cff]/20 to-[#8b5cf6]/20 border border-[#4f8cff]/30 icon-hover">
                    <Icon className="h-6 w-6 text-[#4f8cff]" />
                  </div>
                  <span className="text-base font-semibold text-foreground">{interest.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
