import WellnessHero from "@/components/WellnessHero";
import MoodDetection from "@/components/MoodDetection";
import WearableIntegration from "@/components/WearableIntegration";
import WellnessModes from "@/components/WellnessModes";
import HowItWorks from "@/components/HowItWorks";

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
