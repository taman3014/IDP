import { Button } from "@/components/ui/button";
import { Search, TrendingDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-[70vh] bg-gradient-hero flex items-center justify-center overflow-hidden">
      {/* Floating air particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="air-particle"></div>
        <div className="air-particle"></div>
        <div className="air-particle"></div>
        <div className="air-particle"></div>
        <div className="air-particle"></div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            Monitor Air Quality &
            <span className="text-primary block">Reduce Pollution</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Get real-time weather and air quality data for your location, plus personalized 
            pollution control recommendations to help create a cleaner, healthier environment 
            for your community.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button size="lg" className="hover-lift bg-primary text-primary-foreground px-8 py-3">
              <Search className="h-5 w-5 mr-2" />
              Check Your Area
            </Button>
            <Button variant="outline" size="lg" className="hover-lift px-8 py-3">
              <TrendingDown className="h-5 w-5 mr-2" />
              View Solutions
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-card/70 backdrop-blur-sm rounded-lg p-6 shadow-clean hover-lift">
              <div className="w-12 h-12 bg-air-excellent/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <div className="w-6 h-6 bg-air-excellent rounded-full animate-pulse"></div>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Real-time Monitoring</h3>
              <p className="text-sm text-muted-foreground">
                Live air quality and weather data from trusted sources worldwide
              </p>
            </div>
            
            <div className="bg-card/70 backdrop-blur-sm rounded-lg p-6 shadow-clean hover-lift">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <TrendingDown className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Smart Solutions</h3>
              <p className="text-sm text-muted-foreground">
                Personalized pollution control methods based on your local conditions
              </p>
            </div>
            
            <div className="bg-card/70 backdrop-blur-sm rounded-lg p-6 shadow-clean hover-lift">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4 mx-auto">
                <div className="w-6 h-6 bg-gradient-clean rounded-full animate-float"></div>
              </div>
              <h3 className="font-semibold text-foreground mb-2">Community Impact</h3>
              <p className="text-sm text-muted-foreground">
                Join thousands working together for cleaner air in their communities
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;