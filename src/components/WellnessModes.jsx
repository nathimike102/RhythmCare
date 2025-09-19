import { Card } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { Brain, Moon, Zap, Volume2, Headphones, Clock } from "lucide-react";

const WellnessModes = () => {
  const modes = [
    {
      id: "focus",
      icon: Brain,
      title: "Focus Mode",
      description: "Generate white noise or ambient music designed to enhance concentration and productivity",
      gradient: "bg-gradient-focus",
      benefits: ["Enhanced Concentration", "Reduced Distractions", "Flow State"],
      musicTypes: ["Ambient", "Lo-fi", "Nature Sounds", "Binaural Beats"],
      duration: "25-90 min sessions"
    },
    {
      id: "sleep",
      icon: Moon,
      title: "Sleep Mode",
      description: "Carefully curated relaxing tracks and soundscapes to help you fall asleep naturally",
      gradient: "bg-gradient-calm",
      benefits: ["Faster Sleep Onset", "Deeper Rest", "Morning Refresh"],
      musicTypes: ["Classical", "Rain Sounds", "Meditation", "Slow Instrumentals"],
      duration: "30-120 min cycles"
    },
    {
      id: "motivation",
      icon: Zap,
      title: "Motivation Mode",
      description: "Energetic and uplifting tracks designed to boost mood and enhance performance",
      gradient: "bg-gradient-energy",
      benefits: ["Increased Energy", "Mood Elevation", "Peak Performance"],
      musicTypes: ["Upbeat Pop", "Electronic", "Rock", "Motivational"],
      duration: "15-60 min bursts"
    }
  ];

  return (
    <section className="py-24 px-6 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Wellness Modes for Every Moment
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Specialized music experiences tailored to your specific wellness goals, 
            whether you need focus, rest, or motivation.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {modes.map((mode, index) => (
            <Card key={mode.id} className="p-8 border-0 shadow-card hover:shadow-mood transition-all duration-500 group relative overflow-hidden">
              {/* Background Gradient */}
              <div className={`absolute inset-0 ${mode.gradient} opacity-5 group-hover:opacity-10 transition-opacity duration-300`} />
              
              <div className="relative z-10">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${mode.gradient} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <mode.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {mode.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {mode.description}
                  </p>
                </div>

                {/* Benefits */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Headphones className="w-4 h-4" />
                    Key Benefits
                  </h4>
                  <div className="space-y-2">
                    {mode.benefits.map((benefit, benefitIndex) => (
                      <div key={benefitIndex} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        <span className="text-sm text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Music Types */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Volume2 className="w-4 h-4" />
                    Music Types
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {mode.musicTypes.map((type, typeIndex) => (
                      <Badge key={typeIndex} variant="secondary" className="text-xs">
                        {type}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="mb-8">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{mode.duration}</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button 
                  variant={mode.id === "focus" ? "focus" : mode.id === "sleep" ? "calm" : "energy"} 
                  className="w-full"
                  onClick={() => {
                    alert(`${mode.title} would start here - requires backend integration via Supabase`);
                  }}
                >
                  Try {mode.title}
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <Card className="p-8 border-0 shadow-card bg-gradient-hero/5">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Ready to Transform Your Wellness Journey?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Join thousands of users who have discovered the power of personalized 
              music for mental wellness. Start your free trial today.
            </p>
            <Button 
              variant="hero" 
              size="lg" 
              className="px-8"
              onClick={() => {
                alert('Free trial signup would open here - requires backend integration via Supabase');
              }}
            >
              Start Free Trial
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WellnessModes;