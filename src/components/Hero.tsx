import { Github, Linkedin, Mail, Download, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImage from "@/assets/profile.jpg";

export const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Alex_Johnson_Resume.pdf';
    link.click();
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 px-4">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 animate-fade-in">
            <div className="space-y-2">
              <p className="text-primary font-medium">Hi there! I'm</p>
              <h1 className="text-5xl md:text-6xl font-bold">
                <span className="text-gradient">Alex Johnson</span>
              </h1>
              <p className="text-2xl md:text-3xl text-muted-foreground font-light">
                Passionate Front-End Developer
              </p>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Crafting beautiful, responsive web experiences with Angular and modern front-end technologies. 
              With 2 years of experience, I transform ideas into elegant, user-friendly interfaces.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => scrollToSection("contact")}
                size="lg"
                className="bg-gradient-primary shadow-glow hover:shadow-large transition-all duration-300"
              >
                Get In Touch
              </Button>
              <Button
                onClick={handleDownloadResume}
                variant="secondary"
                size="lg"
                className="transition-all duration-300"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Button>
              <Button
                onClick={handlePrint}
                variant="outline"
                size="lg"
                className="transition-all duration-300 hover:border-primary hover:text-primary"
              >
                <Printer className="h-4 w-4" />
                Print
              </Button>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:alex@example.com"
                className="p-2 rounded-full border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center animate-fade-in-up">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-primary rounded-full blur-2xl opacity-30 animate-float"></div>
              <img
                src={profileImage}
                alt="Alex Johnson - Front-End Developer"
                className="relative w-80 h-80 rounded-full object-cover border-4 border-primary/20 shadow-large hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
