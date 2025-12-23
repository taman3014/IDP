import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Cloud, 
  Sun, 
  Wind, 
  Droplets, 
  Thermometer, 
  Eye,
  Gauge,
  CloudRain,
  RefreshCw,
  AlertTriangle
} from "lucide-react";
import { weatherService, type WeatherData } from "@/services/weatherService";
import { useToast } from "@/hooks/use-toast";

interface WeatherDisplayProps {
  selectedLocation?: string;
  onAqiChange?: (aqi: number | null) => void;
}

const WeatherDisplay = ({ selectedLocation, onAqiChange }: WeatherDisplayProps) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Mock data for when no API key is set
  const mockWeatherData: WeatherData = {
    location: "Los Angeles, CA",
    temperature: 78,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 8.2,
    visibility: 9.1,
    pressure: 30.12,
    uvIndex: 7,
    airQuality: {
      aqi: 78,
      level: "Moderate",
      pm25: 35.2,
      pm10: 48.7,
      o3: 89.1,
      no2: 23.4
    },
    lat: 34.0522,
    lon: -118.2437
  };

  const fetchWeatherData = async (location?: string) => {
    const apiKey = weatherService.getApiKey();
    if (!apiKey) {
      setWeatherData(mockWeatherData);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      let data: WeatherData;
      if (location) {
        data = await weatherService.getWeatherByLocation(location);
      } else {
        try {
          data = await weatherService.getCurrentLocationWeather();
        } catch (geoError) {
          // Fallback to default location if geolocation fails
          data = await weatherService.getWeatherByLocation("Los Angeles, CA");
        }
      }
      setWeatherData(data);
      onAqiChange?.(data.airQuality.aqi);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      toast({
        variant: "destructive",
        title: "Weather Error",
        description: "Failed to fetch weather data. Using demo data instead.",
      });
      setWeatherData(mockWeatherData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData(selectedLocation);
  }, [selectedLocation]);

  const handleRefresh = () => {
    fetchWeatherData(selectedLocation);
  };

  const currentData = weatherData || mockWeatherData;

  const getAirQualityColor = (aqi: number) => {
    if (aqi <= 50) return "air-excellent";
    if (aqi <= 100) return "air-good"; 
    if (aqi <= 150) return "air-moderate";
    if (aqi <= 200) return "air-poor";
    return "air-severe";
  };

  const getAirQualityLevel = (aqi: number) => {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive Groups";
    if (aqi <= 200) return "Unhealthy";
    if (aqi <= 300) return "Very Unhealthy";
    return "Hazardous";
  };

  const isUsingMockData = !weatherService.getApiKey();

  return (
    <section className="py-16" id="weather">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Current Conditions
            </h2>
            <Button
              onClick={handleRefresh}
              size="sm"
              variant="outline"
              disabled={loading}
              className="hover-lift"
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
          
          {isUsingMockData && (
            <div className="max-w-2xl mx-auto mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <div className="flex items-center justify-center gap-2 text-amber-800">
                <AlertTriangle className="h-5 w-5" />
                <p className="text-sm font-medium">
                  Demo Mode: Add your OpenWeather API key in settings to see real data
                </p>
              </div>
            </div>
          )}
          
          <p className="text-lg text-muted-foreground">
            {isUsingMockData ? 'Demo weather and air quality data for' : 'Real-time weather and air quality data for'} {currentData.location}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Weather Card */}
          <Card className="p-8 shadow-clean hover-lift">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-foreground">Weather</h3>
              <Sun className="h-12 w-12 text-amber-500 animate-float" />
            </div>
            
            <div className="space-y-6">
              <div className="text-center pb-6 border-b">
                <div className="text-5xl font-bold text-foreground mb-2">
                  {currentData.temperature}°F
                </div>
                <div className="text-lg text-muted-foreground">
                  {currentData.condition}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-3">
                  <Droplets className="h-5 w-5 text-blue-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Humidity</div>
                    <div className="font-semibold">{currentData.humidity}%</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Wind className="h-5 w-5 text-green-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Wind Speed</div>
                    <div className="font-semibold">{currentData.windSpeed} mph</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Eye className="h-5 w-5 text-purple-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Visibility</div>
                    <div className="font-semibold">{currentData.visibility} mi</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Gauge className="h-5 w-5 text-orange-500" />
                  <div>
                    <div className="text-sm text-muted-foreground">Pressure</div>
                    <div className="font-semibold">{currentData.pressure} in</div>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          {/* Air Quality Card */}
          <Card className="p-8 shadow-warning hover-lift">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-foreground">Air Quality</h3>
            <div className={`w-12 h-12 rounded-full bg-${getAirQualityColor(currentData.airQuality.aqi)} animate-pulse-glow flex items-center justify-center`}>
              <Wind className="h-6 w-6 text-white" />
            </div>
            </div>
            
            <div className="space-y-6">
              <div className="text-center pb-6 border-b">
                <div className="text-5xl font-bold text-foreground mb-2">
                  {currentData.airQuality.aqi}
                </div>
                <Badge 
                  variant="secondary" 
                  className={`text-${getAirQualityColor(currentData.airQuality.aqi)} bg-${getAirQualityColor(currentData.airQuality.aqi)}/10`}
                >
                  {getAirQualityLevel(currentData.airQuality.aqi)}
                </Badge>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{currentData.airQuality.pm25}</div>
                  <div className="text-sm text-muted-foreground">PM2.5 μg/m³</div>
                </div>
                
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{currentData.airQuality.pm10}</div>
                  <div className="text-sm text-muted-foreground">PM10 μg/m³</div>
                </div>
                
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{currentData.airQuality.o3}</div>
                  <div className="text-sm text-muted-foreground">O₃ μg/m³</div>
                </div>
                
                <div className="text-center p-3 bg-muted/50 rounded-lg">
                  <div className="text-2xl font-bold text-foreground">{currentData.airQuality.no2}</div>
                  <div className="text-sm text-muted-foreground">NO₂ μg/m³</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WeatherDisplay;