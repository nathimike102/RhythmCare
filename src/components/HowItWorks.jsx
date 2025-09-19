import { Card } from "@/components/ui/card.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { ArrowRight, Smartphone, Brain, Music, TrendingUp } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      icon: Smartphone,
      title: "Connect & Setup",
      description: "Link your wearable devices and music streaming services. Set your wellness preferences and goals.",
      details: ["Wearable integration", "Music service connection", "Preference setup"],
      color: "bg-gradient-hero"
    },
    {
      step: "02",
      icon: Brain,
      title: "Real-time Analysis",
      description: "Our AI continuously monitors your heart rate, activity, and mood indicators throughout the day.",
      details: ["Heart rate monitoring", "Mood detection", "Activity tracking"],
      color: "bg-gradient-focus"
    },
    {
      step: "03",
      icon: Music,
      title: "Smart Curation",
      description: "Advanced algorithms match your current state with perfectly suited music to enhance your wellness.",
      details: ["AI playlist generation", "BPM matching", "Genre optimization"],
      color: "bg-gradient-calm"
    },
    {
      step: "04",
      icon: TrendingUp,
      title: "Learn & Improve",
      description: "The system learns from your feedback and continuously improves recommendations over time.",
      details: ["User feedback", "Pattern learning", "Personalization"],
      color: "bg-gradient-energy"
    }
  ];

  return (
    <section id="how-it-works" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            How MoodTune Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A sophisticated yet simple process that transforms your biometric data 
            and emotional state into perfectly curated wellness music experiences.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Flow Line */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
          
          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="p-6 border-0 shadow-card hover:shadow-mood transition-all duration-500 group h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-6">
                    <div className={`w-8 h-8 ${step.color} rounded-full flex items-center justify-center text-white text-sm font-bold`}>
                      {step.step}
                    </div>
                  </div>

                  <div className="pt-4">
                    {/* Icon */}
                    <div className={`w-12 h-12 ${step.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {step.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {step.description}
                    </p>

                    {/* Details */}
                    <div className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                          <span className="text-xs text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Arrow for desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-32 -right-3 z-10">
                    <div className="w-6 h-6 bg-white border-2 border-border rounded-full flex items-center justify-center shadow-sm">
                      <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    </div>
                  </div>
                )}

                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center py-4">
                    <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                      <ArrowRight className="w-4 h-4 text-muted-foreground rotate-90" />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Technology Showcase */}
        <div className="mt-20">
          <Card className="p-8 border-0 shadow-card bg-gradient-hero/5">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Powered by Advanced Technology
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our sophisticated AI and machine learning algorithms ensure precise 
                mood detection and optimal music curation for your wellness journey.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "AI Models", value: "Neural Networks" },
                { label: "Data Points", value: "100+ Biometric" },
                { label: "Music Library", value: "50M+ Tracks" },
                { label: "Accuracy Rate", value: "94% Mood Match" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;