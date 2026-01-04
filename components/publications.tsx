import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FileText, CheckCircle2, Clock, ExternalLink } from "lucide-react"

const publications = [
  {
    title: "Burdened by the Flow: A Gendered Perspective on Water and Sanitation",
    status: "Published",
    url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5775442",
  },
  {
    title: "VerkChain: Fortifying Cloud Data Security with Verkle Tree-Based Blockchain Technology",
    status: "Accepted",
    url: "#",
  },
  {
    title: "Advancing Sustainable Seaweed Production: Linking Technology, Policy, and Ecology for a Resilient Blue Economy",
    status: "Accepted",
    url: "#",
  },
  {
    title: "Azolla Cultivation: Improving Cattle Health Through Sustainable and Affordable Feed Solutions",
    status: "Submitted",
    url: "#",
  },
  {
    title: "A Comparative Performance Analysis of Classical Genetic Algorithm on Solving Different 0/1 Knapsack Problem Instances",
    status: "Submitted",
    url: "#",
  },
]

export function Publications() {
  return (
    <section id="publications" className="py-24 bg-[#0d1321]/50 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center section-heading tracking-tight">
            Publications
          </h2>
          <div className="space-y-5">
            {publications.map((pub, index) => (
              <Card
                key={index}
                className="p-7 card-glow bg-card/80 backdrop-blur-sm border-2 border-[#2d3548] gradient-border section-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-5">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-[#4f8cff]/20 to-[#8b5cf6]/20 border border-[#4f8cff]/30 mt-1 icon-hover">
                    <FileText className="h-6 w-6 text-[#4f8cff]" />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-foreground mb-3 text-balance leading-relaxed">
                      {pub.title}
                    </h3>

                    {/* If it's published, wrap it in a link. Otherwise, just show the badge */}
                    {pub.status === "Published" ? (
                      <a
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative z-10 inline-block transition-transform hover:scale-105 active:scale-95"
                      >
                        <Badge
                          variant="default"
                          className="gap-1.5 bg-gradient-to-r from-emerald-500 to-teal-400 text-white border-0 px-4 py-1.5 text-sm font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)] cursor-pointer"
                        >
                          <ExternalLink className="h-4 w-4" />
                          {pub.status} — View Paper
                        </Badge>
                      </a>
                    ) : (
                      <Badge
                        variant={pub.status === "Accepted" ? "default" : "secondary"}
                        className={
                          pub.status === "Accepted"
                            ? "gap-1.5 bg-gradient-to-r from-[#4f8cff] to-[#8b5cf6] text-white border-0 px-4 py-1.5 text-sm font-semibold"
                            : "gap-1.5 bg-[#1a1f2e] border-2 border-[#4f8cff]/30 text-slate-300 px-4 py-1.5 text-sm font-semibold"
                        }
                      >
                        {pub.status === "Accepted" ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                        {pub.status}
                      </Badge>
                    )}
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
