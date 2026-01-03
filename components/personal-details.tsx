import { Card } from "@/components/ui/card"
import { MapPin, GraduationCap, BookOpen, Calendar, Languages } from "lucide-react"

const details = [
  { icon: MapPin, label: "Location", value: "Coimbatore, India" },
  { icon: GraduationCap, label: "Degree", value: "B.Tech in Computer Science and Engineering" },
  { icon: BookOpen, label: "Institution", value: "Amrita Vishwa Vidyapeetham" },
  { icon: Calendar, label: "Expected Graduation", value: "2027" },
  { icon: Languages, label: "Languages Known", value: "Tamil, English, Malayalam" },
]

export function PersonalDetails() {
  return (
    <section id="about" className="py-20 bg-[#0d1321]/50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            About Me
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {details.map((detail) => {
              const Icon = detail.icon
              return (
                <Card
                  key={detail.label}
                  className="p-5 bg-card border-[#2d3548] hover:border-[#4f8cff]/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-[#4f8cff]/20 to-[#8b5cf6]/20">
                      <Icon className="h-5 w-5 text-[#4f8cff]" />
                    </div>
                    <div>
                      <p className="text-sm text-slate-400 mb-1">{detail.label}</p>
                      <p className="text-sm font-medium text-foreground leading-relaxed">{detail.value}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
            <Card className="p-5 bg-card border-[#2d3548] hover:border-[#8b5cf6]/50 hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all duration-300">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-[#8b5cf6]/20 to-[#4f8cff]/20">
                  <GraduationCap className="h-5 w-5 text-[#8b5cf6]" />
                </div>
                <div>
                  <p className="text-sm text-slate-400 mb-1">GPA</p>
                  <p className="text-2xl font-bold gradient-text">9.42</p>
                </div>
              </div>
            </Card>
          </div>

          <Card className="p-8 bg-card border-[#2d3548] hover:border-[#4f8cff]/30 transition-all duration-300">
            <p className="text-base text-foreground leading-relaxed">
              I am a Computer Science undergraduate with strong academic performance and hands-on experience across web
              development, embedded systems, blockchain, and machine learning.
            </p>
          </Card>
        </div>
      </div>
    </section>
  )
}
