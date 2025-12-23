import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import LocationSearch from "@/components/LocationSearch";
import WeatherDisplay from "@/components/WeatherDisplay";
import PollutionSolutions from "@/components/PollutionSolutions";
import IndianLaws from "@/components/IndianLaws";

const Index = () => {
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [aqi, setAqi] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <LocationSearch onLocationSelect={setSelectedLocation} />
      <WeatherDisplay
        selectedLocation={selectedLocation}
        onAqiChange={(v) => setAqi(v)}
      />
      <section className="mt-6">
        <IndianLaws aqi={aqi} />
      </section>
      <PollutionSolutions />

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Together We Can Clean Our Air
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Every action counts in the fight against air pollution. Join
              thousands of others working to create cleaner, healthier
              communities.
            </p>
          </div>

          <div className="border-t pt-8">
            <p className="text-sm text-muted-foreground">
              © 2025 AirGuard. Powered by OpenWeather API and environmental data sources.
            </p>
            
          </div>
        </div>
      </footer>
    </div>
  );
};


export default Index;