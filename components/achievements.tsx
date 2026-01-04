import { Card } from "@/components/ui/card"
import { Trophy, Award, Star } from "lucide-react"

const achievements = [
  {
    icon: Trophy,
    title: "Top 100 students across Amrita campuses",
    event: "Nominated to attend SEFA 2025 (Microsoft India)",
  },
  {
    icon: Award,
    title: "Academic Topper",
    event: "10th & 12th Grade",
  },
  {
    icon: Star,
    title: "Top 5 rank in CSE department",
    event: "Amrita Vishwa Vidyapeetham",
  },
]

export function Achievements() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            Achievements & Competitions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement) => {
              const Icon = achievement.icon
              return (
                <Card key={achievement.title} className="p-6 card-glow bg-card border-[#2d3548] text-center">
                  <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-[#8b5cf6]/20 to-[#4f8cff]/20 mb-4">
                    <Icon className="h-8 w-8 text-[#8b5cf6]" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2 text-balance">{achievement.title}</h3>
                  <p className="text-sm text-muted-foreground">{achievement.event}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
