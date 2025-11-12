import { ExternalLink, Github, Folder } from "lucide-react";
import { Button } from "@/components/ui/button";
import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";

const projects = [
  {
    title: "Analytics Dashboard",
    description: "A comprehensive Angular dashboard with real-time data visualization, charts, and customizable widgets for business intelligence.",
    image: project1,
    tags: ["Angular", "TypeScript", "Chart.js", "RxJS"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "E-Commerce Platform",
    description: "Modern e-commerce solution with shopping cart, payment integration, and responsive design for seamless shopping experience.",
    image: project2,
    tags: ["Angular", "Tailwind CSS", "REST API", "Firebase"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
  {
    title: "Task Management App",
    description: "Intuitive task manager with drag-and-drop functionality, team collaboration features, and progress tracking.",
    image: project3,
    tags: ["Angular", "TypeScript", "Angular Material", "NgRx"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 bg-gradient-subtle">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <Folder className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group glass rounded-xl overflow-hidden hover:shadow-large transition-all duration-500 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-2">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" variant="secondary" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Live
                    </Button>
                  </a>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Button size="sm" variant="secondary" className="gap-2">
                      <Github className="h-4 w-4" />
                      Code
                    </Button>
                  </a>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
