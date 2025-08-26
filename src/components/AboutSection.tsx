import profileImage from "@/assets/profile-image.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="animate-fade-in order-2 lg:order-1">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-3xl blur-lg group-hover:blur-xl transition-all duration-500"></div>
              <div className="relative">
                <img 
                  src={profileImage} 
                  alt="Harry k - Web Developer" 
                  className="w-full max-w-md mx-auto h-auto rounded-3xl object-cover shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-xl">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="animate-fade-in-delay order-1 lg:order-2">
            <div className="mb-8">
              <p className="text-lg font-mono text-primary mb-4 tracking-wider">
                // ABOUT ME
              </p>
              <h2 className="heading-secondary mb-8">
                Passionate Developer &<br/>
                <span className="text-gradient">Creative Designer</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                I'm a passionate Full Stack Web Developer with over 5 years of experience creating 
                digital solutions that bridge the gap between design and technology. I specialize 
                in building responsive, user-friendly applications using modern web technologies.
              </p>
              <p>
                My expertise spans across frontend frameworks like React and Vue.js, backend 
                technologies including Node.js and Python, and cloud platforms like AWS and Azure. 
                I'm committed to writing clean, maintainable code and delivering exceptional user experiences.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              {[
                { label: "Frontend", tech: "React, Vue.js, TypeScript", icon: "🎨" },
                { label: "Backend", tech: "Node.js, Python, PostgreSQL", icon: "⚙️" },
                { label: "Design", tech: "Figma, Adobe XD, UI/UX", icon: "✨" },
                { label: "Cloud", tech: "AWS, Azure, Docker", icon: "☁️" }
              ].map((item, index) => (
                <div key={item.label} className="card-elevated p-6 hover:scale-105 transition-all duration-300">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <h3 className="text-primary font-bold text-lg mb-2">{item.label}</h3>
                  <p className="text-gray-600 text-sm">{item.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;