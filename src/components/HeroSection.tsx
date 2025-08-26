import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/cv.pdf';
    link.download = 'John_Doe_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center hero-gradient relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Floating geometric elements */}
      <div className="floating-orb w-32 h-32 top-20 left-10"></div>
      <div className="floating-orb w-24 h-24 bottom-32 right-16"></div>
      <div className="floating-orb w-16 h-16 top-1/3 left-1/4"></div>
      <div className="floating-orb w-20 h-20 bottom-20 left-1/3"></div>
      
      <div className="container-max relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <div className="animate-fade-in">
            <p className="text-lg font-mono text-gray-600 mb-4 tracking-wider">
              // WELCOME TO MY DIGITAL SPACE
            </p>
            <h1 className="heading-primary mb-8">
              Harry <span className="font-light">K.</span>
            </h1>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
              <span className="text-2xl md:text-3xl font-sans font-light text-gray-700">
                Full Stack Developer
              </span>
              <div className="hidden md:block w-px h-8 bg-gradient-to-b from-transparent via-gray-400 to-transparent"></div>
              <span className="text-2xl md:text-3xl font-sans font-light text-gray-700">
                UI/UX Designer
              </span>
            </div>
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Crafting exceptional digital experiences through innovative design and cutting-edge technology
            </p>
          </div>
          
          <div className="animate-fade-in-delay flex flex-col sm:flex-row gap-6 justify-center">
            <Button 
              onClick={downloadCV}
              className="btn-primary text-lg px-10 py-6 font-medium"
            >
              Download CV
              <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </Button>
            <Button 
              variant="outline"
              className="text-lg px-10 py-6 font-medium border-2 border-gray-300 hover:border-primary hover:text-primary transition-all duration-300 bg-white/80 backdrop-blur-sm"
            >
              View Portfolio
              <svg className="w-5 h-5 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </Button>
          </div>
        </div>
      </div>

      {/* Animated scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-pulse-glow">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;