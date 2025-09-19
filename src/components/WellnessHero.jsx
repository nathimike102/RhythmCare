import { Button } from "@/components/ui/button.jsx";
import { Heart, Music, Brain } from "lucide-react";
import heroImage from "@/assets/hero-wellness.jpg";

const WellnessHero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-hero opacity-90" />
      
      {/* Hero Image */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Mental wellness through personalized music"
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
          <Heart className="w-8 h-8 text-white animate-pulse-glow" />
        </div>
      </div>
      
      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: "2s" }}>
        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
          <Music className="w-10 h-10 text-white animate-pulse-glow" />
        </div>
      </div>

      <div className="absolute bottom-32 left-20 animate-float" style={{ animationDelay: "4s" }}>
        <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center">
          <Brain className="w-6 h-6 text-white animate-pulse-glow" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="text-6xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Personalized Music for
          <span className="block bg-gradient-to-r from-white to-primary-glow bg-clip-text text-transparent">
            Mental Wellness
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto leading-relaxed">
          Harness heart rate data and AI-powered mood detection to create playlists 
          that enhance your mental state and promote emotional well-being.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <Button 
            variant="glass" 
            size="lg" 
            className="text-lg px-8 py-4"
            onClick={() => {
              const moodSection = document.getElementById('mood-detection');
              moodSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Start Your Wellness Journey
          </Button>
          <Button 
            variant="ghost" 
            size="lg" 
            className="text-lg px-8 py-4 text-white border-white/30 hover:bg-white/10"
            onClick={() => {
              const howItWorksSection = document.getElementById('how-it-works');
              howItWorksSection?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            See How It Works
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">Real-time</div>
            <div className="text-white/80">Mood Detection</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">AI-Powered</div>
            <div className="text-white/80">Playlist Curation</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-2">Wearable</div>
            <div className="text-white/80">Integration</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WellnessHero;