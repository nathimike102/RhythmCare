import { Card } from "@/components/ui/card.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Heart, Camera, Mic, Smartphone } from "lucide-react";
import moodImage from "@/assets/mood-visualization.jpg";

const MoodDetection = () => {
  const detectionMethods = [
    {
      icon: Heart,
      title: "Heart Rate Variability",
      description: "Monitor stress and relaxation levels through real-time HRV analysis",
      color: "bg-gradient-calm",
    },
    {
      icon: Camera,
      title: "Facial Expression Analysis",
      description: "Optional facial emotion detection using advanced computer vision",
      color: "bg-gradient-focus",
    },
    {
      icon: Mic,
      title: "Voice Tone Analysis",
      description: "Detect emotional states through voice pitch and tone patterns",
      color: "bg-gradient-energy",
    },
    {
      icon: Smartphone,
      title: "Manual Input",
      description: "Simple self-reporting for users who prefer direct mood selection",
      color: "bg-gradient-hero",
    },
  ];

  return (
    <section id="mood-detection" className="py-24 px-6 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Advanced Mood Detection
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Multiple methods ensure accurate emotional state detection, 
            creating the perfect musical companion for your mental wellness journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-mood">
              <img 
                src={moodImage} 
                alt="Mood visualization with flowing colors"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-hero/20" />
            </div>
            
            {/* Floating mood indicators */}
            <div className="absolute -top-6 -right-6 w-16 h-16 bg-calm text-calm-foreground rounded-full flex items-center justify-center font-bold text-lg animate-pulse-glow">
              😌
            </div>
            <div className="absolute top-1/2 -left-8 w-20 h-20 bg-energy text-energy-foreground rounded-full flex items-center justify-center font-bold text-xl animate-float">
              😊
            </div>
            <div className="absolute -bottom-4 left-1/3 w-14 h-14 bg-focus text-focus-foreground rounded-full flex items-center justify-center font-bold animate-pulse-glow" style={{ animationDelay: "1s" }}>
              🧘
            </div>
          </div>

          {/* Content Side */}
          <div className="space-y-6">
            {detectionMethods.map((method, index) => (
              <Card key={index} className="p-6 border-0 shadow-card hover:shadow-mood transition-all duration-500 group">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${method.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <method.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {method.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {method.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
            
            <div className="pt-6">
              <Button 
                variant="hero" 
                size="lg" 
                className="w-full"
                onClick={() => {
                  const wearableSection = document.getElementById('wearable-integration');
                  wearableSection?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Experience Intelligent Detection
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoodDetection;