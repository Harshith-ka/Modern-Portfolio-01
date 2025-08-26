const AchievementsSection = () => {
  const achievements = [
    {
      year: "2024",
      title: "Senior Full Stack Developer",
      company: "TechCorp Solutions",
      description: "Led a team of 5 developers in building a scalable e-commerce platform serving 100K+ users",
      type: "professional"
    },
    {
      year: "2023",
      title: "AWS Certified Solutions Architect",
      company: "Amazon Web Services",
      description: "Achieved professional certification in cloud architecture and infrastructure design",
      type: "certification"
    },
    {
      year: "2022",
      title: "Best Innovative Project Award",
      company: "Digital Innovation Summit",
      description: "Recognized for developing an AI-powered customer service chatbot that increased efficiency by 40%",
      type: "award"
    },
    {
      year: "2021",
      title: "Computer Science Degree",
      company: "University of Technology",
      description: "Graduated Magna Cum Laude with specialization in Software Engineering and Machine Learning",
      type: "education"
    },
    {
      year: "2020",
      title: "Full Stack Developer",
      company: "StartupHub Inc",
      description: "Developed and maintained multiple React applications, reducing load times by 60%",
      type: "professional"
    }
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "professional": return "💼";
      case "certification": return "🏆";
      case "award": return "🥇";
      case "education": return "🎓";
      default: return "📌";
    }
  };

  const getGradient = (type: string) => {
    switch (type) {
      case "professional": return "from-blue-500 to-purple-600";
      case "certification": return "from-yellow-500 to-orange-500";
      case "award": return "from-green-500 to-emerald-600";
      case "education": return "from-purple-500 to-pink-600";
      default: return "from-gray-400 to-gray-600";
    }
  };

  return (
    <section id="achievements" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-max">
        <div className="text-center mb-20">
          <p className="text-lg font-mono text-primary mb-4 tracking-wider">
            // MY JOURNEY
          </p>
          <h2 className="heading-secondary mb-6">
            Career <span className="text-gradient">Milestones</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Key achievements and milestones that have shaped my professional journey
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="timeline-line absolute left-8 md:left-1/2 transform md:-translate-x-px h-full"></div>

          <div className="space-y-16">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                } animate-fade-in`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline dot */}
                <div className={`timeline-dot absolute left-6 md:left-1/2 transform md:-translate-x-1/2 z-10`}>
                  <div className={`w-4 h-4 bg-gradient-to-br ${getGradient(achievement.type)} rounded-full`}></div>
                </div>

                {/* Content */}
                <div className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                  <div className="card-elevated p-8 group hover:scale-105 transition-all duration-500">
                    <div className="flex items-center mb-6">
                      <div className={`w-16 h-16 bg-gradient-to-br ${getGradient(achievement.type)} rounded-2xl flex items-center justify-center mr-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-2xl">{getIcon(achievement.type)}</span>
                      </div>
                      <div>
                        <span className="text-2xl font-bold text-primary">{achievement.year}</span>
                        <div className="w-12 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-1"></div>
                      </div>
                    </div>
                    
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">
                      {achievement.title}
                    </h3>
                    <p className="text-lg font-semibold text-primary mb-4">{achievement.company}</p>
                    <p className="text-gray-700 leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { number: "50+", label: "Projects Completed", icon: "🚀" },
            { number: "5+", label: "Years Experience", icon: "⏱️" },
            { number: "20+", label: "Happy Clients", icon: "😊" },
            { number: "3", label: "Awards Won", icon: "🏆" }
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className="text-center card-glass p-8 animate-fade-scale"
              style={{ animationDelay: `${index * 0.1 + 1}s` }}
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div className="text-4xl font-bold text-gradient mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;