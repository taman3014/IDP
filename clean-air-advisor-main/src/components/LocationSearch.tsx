import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, MapPin, Navigation, Loader2 } from "lucide-react";
import { weatherService } from "@/services/weatherService";
import { useToast } from "@/hooks/use-toast";

interface LocationSearchProps {
  onLocationSelect?: (location: string) => void;
}

const LocationSearch = ({ onLocationSelect }: LocationSearchProps) => {
  const [location, setLocation] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [isUsingGPS, setIsUsingGPS] = useState(false);
  const { toast } = useToast();
  
  const [suggestions] = useState([
    "New York, NY",
    "Los Angeles, CA", 
    "Chicago, IL",
    "Houston, TX",
    "Phoenix, AZ",
    "Philadelphia, PA",
    "San Antonio, TX",
    "San Diego, CA"
  ]);

  const handleSearch = useCallback(async () => {
    if (!location.trim()) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter a location to search",
      });
      return;
    }

    const apiKey = weatherService.getApiKey();
    if (!apiKey) {
      toast({
        variant: "destructive",
        title: "API Key Required", 
        description: "Please add your OpenWeather API key in settings to search locations",
      });
      return;
    }

    setIsSearching(true);
    try {
      // Just validate the location exists, then pass it to parent
      await weatherService.searchLocations(location);
      onLocationSelect?.(location);
      toast({
        title: "Location Selected",
        description: `Weather data updated for ${location}`,
      });
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Search Error",
        description: "Location not found. Please try a different search term.",
      });
    } finally {
      setIsSearching(false);
    }
  }, [location, onLocationSelect, toast]);

  const handleUseGPS = useCallback(async () => {
    const apiKey = weatherService.getApiKey();
    if (!apiKey) {
      toast({
        variant: "destructive",
        title: "API Key Required",
        description: "Please add your OpenWeather API key in settings to use GPS location",
      });
      return;
    }

    setIsUsingGPS(true);
    try {
      onLocationSelect?.(""); // Empty string triggers GPS in WeatherDisplay
      toast({
        title: "Using GPS Location",
        description: "Getting weather data for your current location",
      });
    } catch (error) {
      toast({
        variant: "destructive", 
        title: "GPS Error",
        description: "Could not get your location. Please try searching manually.",
      });
    } finally {
      setIsUsingGPS(false);
    }
  }, [onLocationSelect, toast]);

  const handleSuggestionClick = useCallback((city: string) => {
    setLocation(city);
    onLocationSelect?.(city);
  }, [onLocationSelect]);

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Find Your Local Air Quality
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Search for any city or state to get real-time weather data and 
            customized pollution control recommendations for your area.
          </p>
        </div>
        
        <div className="max-w-2xl mx-auto mb-12">
          <Card className="p-6 shadow-clean">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Enter city, state, or ZIP code..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-10 h-12 text-lg"
                />
              </div>
              <Button className="h-12 px-8 hover-lift bg-primary" onClick={handleSearch} disabled={isSearching}>
                {isSearching ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <Search className="h-5 w-5 mr-2" />}
                {isSearching ? "Searching..." : "Search"}
              </Button>
              <Button variant="outline" className="h-12 px-6 hover-lift" onClick={handleUseGPS} disabled={isUsingGPS}>
                {isUsingGPS ? <Loader2 className="h-5 w-5 mr-2 animate-spin" /> : <Navigation className="h-5 w-5 mr-2" />}
                {isUsingGPS ? "Getting Location..." : "Use GPS"}
              </Button>
            </div>
          </Card>
        </div>
        
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-foreground mb-4">
            Popular Locations
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {suggestions.map((city) => (
              <Button
                key={city}
                variant="outline"
                size="sm"
                className="hover-lift"
                onClick={() => handleSuggestionClick(city)}
              >
                {city}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSearch;