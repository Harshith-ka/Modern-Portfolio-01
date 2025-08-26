import { useState, useEffect, useRef } from "react";

interface Skill {
  name: string;
  percentage: number;
  category: string;
  icon: string;
}

const SkillsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const skills: Skill[] = [
    { name: "React & TypeScript", percentage: 95, category: "Frontend", icon: "⚛️" },
    { name: "Node.js & Express", percentage: 90, category: "Backend", icon: "🚀" },
    { name: "Python & Django", percentage: 85, category: "Backend", icon: "🐍" },
    { name: "UI/UX Design", percentage: 80, category: "Design", icon: "🎨" },
    { name: "AWS & Cloud", percentage: 75, category: "DevOps", icon: "☁️" },
    { name: "PostgreSQL & MongoDB", percentage: 88, category: "Database", icon: "🗃️" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="skills" className="section-padding bg-gradient-to-br from-white to-gray-50">
      <div className="container-max">
        <div className="text-center mb-20">
          <p className="text-lg font-mono text-primary mb-4 tracking-wider">
            // MY EXPERTISE
          </p>
          <h2 className="heading-secondary mb-6">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            A comprehensive overview of my technical expertise and professional capabilities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {skills.map((skill, index) => (
            <div 
              key={skill.name}
              className="skill-container animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <span className="text-2xl">{skill.icon}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {skill.name}
                  </h3>
                  <p className="text-sm text-primary font-semibold">
                    {skill.category}
                  </p>
                </div>
              </div>
              
              <div className="mb-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Proficiency</span>
                  <span className="text-sm font-bold text-primary">
                    {skill.percentage}%
                  </span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress"
                    style={{ 
                      width: isVisible ? `${skill.percentage}%` : '0%'
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Technology Stack */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">
            Technology Stack
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {[
              { name: "React", color: "from-blue-500 to-cyan-500" },
              { name: "Vue.js", color: "from-green-500 to-emerald-500" },
              { name: "Node.js", color: "from-green-600 to-green-700" },
              { name: "Python", color: "from-yellow-500 to-orange-500" },
              { name: "TypeScript", color: "from-blue-600 to-blue-700" },
              { name: "Docker", color: "from-blue-500 to-blue-600" },
              { name: "AWS", color: "from-orange-500 to-yellow-500" },
              { name: "PostgreSQL", color: "from-blue-700 to-indigo-700" },
              { name: "MongoDB", color: "from-green-600 to-green-700" },
              { name: "Figma", color: "from-purple-500 to-pink-500" },
              { name: "Git", color: "from-red-500 to-orange-500" },
              { name: "GraphQL", color: "from-pink-500 to-purple-500" }
            ].map((tech, index) => (
              <div 
                key={tech.name}
                className="card-glass text-center py-6 px-4 animate-fade-scale"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${tech.color} rounded-xl mx-auto mb-3 flex items-center justify-center shadow-lg`}>
                  <div className="w-6 h-6 bg-white rounded-md"></div>
                </div>
                <p className="font-semibold text-gray-700 text-sm">{tech.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;