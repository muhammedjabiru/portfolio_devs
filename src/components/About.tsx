import { Sparkles } from "lucide-react";

export const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">About Me</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Building Digital <span className="text-gradient">Experiences</span>
          </h2>
        </div>

        <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
          <p className="animate-fade-in">
            I'm a passionate front-end developer with 2 years of experience specializing in Angular and modern web technologies. 
            My journey in web development started with a curiosity about how interactive websites work, and it has evolved into 
            a career dedicated to creating seamless user experiences.
          </p>
          <p className="animate-fade-in-up">
            I believe great design meets functionality where user needs drive every decision. My approach combines clean code 
            practices with creative problem-solving to build applications that are not just functional, but delightful to use.
          </p>
          <p className="animate-fade-in-up">
            When I'm not coding, you'll find me exploring the latest web technologies, contributing to open-source projects, 
            or sharing knowledge with the developer community.
          </p>
        </div>
      </div>
    </section>
  );
};
