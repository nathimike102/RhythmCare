import WellnessHero from "@/components/WellnessHero.jsx";
import MoodDetection from "@/components/MoodDetection.jsx";
import WearableIntegration from "@/components/WearableIntegration.jsx";
import WellnessModes from "@/components/WellnessModes.jsx";
import HowItWorks from "@/components/HowItWorks.jsx";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <WellnessHero />
      <MoodDetection />
      <WearableIntegration />
      <WellnessModes />
      <HowItWorks />
    </div>
  );
};

export default Index;