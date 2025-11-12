import { Code2 } from "lucide-react";
import { useEffect, useState } from "react";

const skills = [
  { name: "Angular", level: 90, icon: "🅰️" },
  { name: "TypeScript", level: 85, icon: "📘" },
  { name: "JavaScript", level: 90, icon: "⚡" },
  { name: "HTML5", level: 95, icon: "🌐" },
  { name: "CSS3", level: 90, icon: "🎨" },
  { name: "Tailwind CSS", level: 85, icon: "💨" },
  { name: "Responsive Design", level: 88, icon: "📱" },
  { name: "Git", level: 80, icon: "🔧" },
];

export const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const section = document.getElementById("skills");
    if (section) observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass">
            <Code2 className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Technical Skills</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            My <span className="text-gradient">Expertise</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="glass p-6 rounded-xl hover:shadow-glow transition-all duration-300"
              style={{
                animation: isVisible ? `fade-in-up 0.6s ease-out ${index * 0.1}s both` : "none",
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{skill.icon}</span>
                  <span className="font-semibold text-lg">{skill.name}</span>
                </div>
                <span className="text-primary font-bold">{skill.level}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-primary h-full rounded-full transition-all duration-1000 ease-out"
                  style={{
                    width: isVisible ? `${skill.level}%` : "0%",
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
