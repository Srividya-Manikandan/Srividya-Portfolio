import { Button } from "@/components/ui/button"
import { Github, Linkedin, Download } from "lucide-react"

export function Hero() {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="gradient-glow mb-8">
              <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold mb-6 text-balance gradient-text tracking-tight">
                Srividya Manikandan
              </h1>
            </div>
            <p className="text-2xl sm:text-3xl text-slate-300 mb-6 font-medium tracking-wide">
              Computer Science & Engineering Undergraduate
            </p>
            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              Aspiring computer science student passionate about building impactful, technology-driven solutions.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button
                size="lg"
                asChild
                className="gap-2 bg-gradient-to-r from-[#4f8cff] to-[#8b5cf6] hover:from-[#6ba3ff] hover:to-[#a374f9] hover:shadow-[0_0_40px_rgba(79,140,255,0.8)] transition-all duration-300 text-white border-0 btn-pulse text-base px-8 py-6"
              >
                <a
                  href="/Srividya-Resume.pdf"
                  download
                >
                  <Download className="h-5 w-5" />
                  Download Resume
                </a>
              </Button>

              <Button
                variant="outline"
                size="lg"
                asChild
                className="gap-2 bg-transparent border-2 border-slate-700 text-foreground hover:border-[#4f8cff] hover:bg-[#4f8cff]/10 hover:shadow-[0_0_20px_rgba(79,140,255,0.5)] transition-all duration-300 text-base px-8 py-6"
              >
                <a href="https://github.com/Srividya-Manikandan" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <Github className="h-5 w-5" />
                  GitHub
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="gap-2 bg-transparent border-2 border-slate-700 text-foreground hover:border-[#8b5cf6] hover:bg-[#8b5cf6]/10 hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] transition-all duration-300 text-base px-8 py-6"
              >
                <a href="https://www.linkedin.com/in/srividya-manikandan/" target="_blank" rel="noopener noreferrer" className="gap-2">
                  <Linkedin className="h-5 w-5" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
