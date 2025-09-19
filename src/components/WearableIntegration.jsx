import { Card } from "@/components/ui/card.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Watch, Activity, Moon, TrendingUp } from "lucide-react";
import smartwatchImage from "@/assets/smartwatch-feature.jpg";

const WearableIntegration = () => {
  const wearableFeatures = [
    {
      icon: Activity,
      title: "Heart Rate Monitoring",
      description: "Continuous tracking of heart rate patterns to detect stress levels",
      metrics: ["BPM", "HRV", "Stress Index"]
    },
    {
      icon: Moon,
      title: "Sleep Pattern Analysis",
      description: "Monitor sleep quality to adjust evening wellness routines",
      metrics: ["Sleep Score", "REM Cycles", "Recovery"]
    },
    {
      icon: TrendingUp,
      title: "Activity Context",
      description: "Consider physical activity when curating mood-appropriate music",
      metrics: ["Steps", "Calories", "Active Minutes"]
    }
  ];

  const supportedDevices = [
    { name: "Apple Watch", compatibility: "Full" },
    { name: "Fitbit", compatibility: "Full" },
    { name: "Garmin", compatibility: "Partial" },
    { name: "Samsung Galaxy", compatibility: "Full" },
    { name: "Polar", compatibility: "Partial" },
    { name: "Amazfit", compatibility: "Limited" }
  ];

  return (
    <section id="wearable-integration" className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Seamless Wearable Integration
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect your favorite fitness trackers and smartwatches to unlock 
            the full potential of personalized wellness music curation.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Side */}
          <div className="space-y-8">
            <div className="space-y-6">
              {wearableFeatures.map((feature, index) => (
                <Card key={index} className="p-6 border-0 shadow-card hover:shadow-mood transition-all duration-500 group">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-hero rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground mb-3">
                        {feature.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {feature.metrics.map((metric, metricIndex) => (
                          <Badge key={metricIndex} variant="secondary" className="text-xs">
                            {metric}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Supported Devices */}
            <Card className="p-6 border-0 shadow-card">
              <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Watch className="w-5 h-5" />
                Supported Devices
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {supportedDevices.map((device, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <span className="text-sm font-medium">{device.name}</span>
                    <Badge 
                      variant={device.compatibility === "Full" ? "default" : 
                              device.compatibility === "Partial" ? "secondary" : "outline"}
                      className="text-xs"
                    >
                      {device.compatibility}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>

            <Button 
              variant="hero" 
              size="lg" 
              className="w-full"
              onClick={() => {
                alert('Device connection would open here - requires backend integration via Supabase');
              }}
            >
              Connect Your Device
            </Button>
          </div>

          {/* Image Side */}
          <div className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-mood">
              <img 
                src={smartwatchImage} 
                alt="Smartwatch displaying biometric data and music controls"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-hero/10" />
            </div>
            
            {/* Floating data visualizations */}
            <div className="absolute -top-6 -left-6 bg-white rounded-xl p-4 shadow-mood animate-float">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-calm rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">72 BPM</span>
              </div>
            </div>
            
            <div className="absolute top-1/4 -right-8 bg-white rounded-xl p-4 shadow-mood animate-float" style={{ animationDelay: "2s" }}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-energy rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Low Stress</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 left-1/4 bg-white rounded-xl p-4 shadow-mood animate-float" style={{ animationDelay: "4s" }}>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-focus rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Rest Mode</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WearableIntegration;