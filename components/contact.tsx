import { Button } from "@/components/ui/button"
import { Mail, Github, Linkedin } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">Get In Touch</h2>
          <p className="text-lg text-slate-400 mb-10 leading-relaxed">
            I'm always open to discussing new opportunities, collaborations, or interesting projects. Feel free to reach
            out!
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="outline"
              size="lg"
              asChild
              className="gap-2 bg-transparent border-slate-700 text-foreground hover:border-[#4f8cff] hover:shadow-[0_0_15px_rgba(79,140,255,0.4)] transition-all duration-300"
            >
              <a href="mailto:srividya10a35@gmail.com">
                <Mail className="h-4 w-4" />
                Email Me
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="gap-2 bg-transparent border-slate-700 text-foreground hover:border-[#4f8cff] hover:shadow-[0_0_15px_rgba(79,140,255,0.4)] transition-all duration-300"
            >
              <a href="https://github.com/Srividya-Manikandan" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Github className="h-4 w-4" />
                GitHub
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="gap-2 bg-transparent border-slate-700 text-foreground hover:border-[#8b5cf6] hover:shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all duration-300"
            >
              <a href="https://www.linkedin.com/in/srividya-manikandan/" target="_blank" rel="noopener noreferrer" className="gap-2">
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </Button>
          </div>
          <div className="mt-16 pt-8 border-t border-[#2d3548]">
            <p className="text-sm text-slate-500">© 2025 Srividya Manikandan. Built with Next.js and Tailwind CSS.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
