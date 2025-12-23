const OPENWEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5';
const AIR_POLLUTION_URL = 'https://api.openweathermap.org/data/2.5/air_pollution';

export interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  pressure: number;
  uvIndex: number;
  airQuality: {
    aqi: number;
    level: string;
    pm25: number;
    pm10: number;
    o3: number;
    no2: number;
  };
  lat: number;
  lon: number;
}

export interface LocationResult {
  name: string;
  country: string;
  state?: string;
  lat: number;
  lon: number;
}

class WeatherService {
  private apiKey: string | null = null;

  constructor() {
    this.apiKey = localStorage.getItem('openweather_api_key');
  }

  setApiKey(apiKey: string) {
    this.apiKey = apiKey;
    localStorage.setItem('openweather_api_key', apiKey);
  }

  getApiKey(): string | null {
    return this.apiKey;
  }

  removeApiKey() {
    this.apiKey = null;
    localStorage.removeItem('openweather_api_key');
  }

  async searchLocations(query: string): Promise<LocationResult[]> {
    if (!this.apiKey) throw new Error('API key not set');

    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=5&appid=${this.apiKey}`
    );

    if (!response.ok) {
      throw new Error('Failed to search locations');
    }

    return response.json();
  }

  async getCurrentLocationWeather(): Promise<WeatherData> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const weather = await this.getWeatherByCoords(latitude, longitude);
            resolve(weather);
          } catch (error) {
            reject(error);
          }
        },
        (error) => reject(error)
      );
    });
  }

  async getWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
    if (!this.apiKey) throw new Error('API key not set');

    // Fetch weather data
    const weatherResponse = await fetch(
      `${OPENWEATHER_BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${this.apiKey}&units=imperial`
    );

    if (!weatherResponse.ok) {
      throw new Error('Failed to fetch weather data');
    }

    const weatherData = await weatherResponse.json();

    // Fetch air pollution data
    const airResponse = await fetch(
      `${AIR_POLLUTION_URL}?lat=${lat}&lon=${lon}&appid=${this.apiKey}`
    );

    if (!airResponse.ok) {
      throw new Error('Failed to fetch air quality data');
    }

    const airData = await airResponse.json();

    // Fetch UV index
    const uvResponse = await fetch(
      `${OPENWEATHER_BASE_URL}/uvi?lat=${lat}&lon=${lon}&appid=${this.apiKey}`
    );

    let uvIndex = 0;
    if (uvResponse.ok) {
      const uvData = await uvResponse.json();
      uvIndex = uvData.value || 0;
    }

    return this.transformWeatherData(weatherData, airData, uvIndex);
  }

  async getWeatherByLocation(location: string): Promise<WeatherData> {
    const locations = await this.searchLocations(location);
    if (locations.length === 0) {
      throw new Error('Location not found');
    }

    const { lat, lon } = locations[0];
    return this.getWeatherByCoords(lat, lon);
  }

  private transformWeatherData(weatherData: any, airData: any, uvIndex: number): WeatherData {
    const aqi = airData.list[0].main.aqi;
    const components = airData.list[0].components;

    return {
      location: `${weatherData.name}, ${weatherData.sys.country}`,
      temperature: Math.round(weatherData.main.temp),
      condition: weatherData.weather[0].description
        .split(' ')
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' '),
      humidity: weatherData.main.humidity,
      windSpeed: Math.round(weatherData.wind.speed * 10) / 10,
      visibility: Math.round((weatherData.visibility / 1609.34) * 10) / 10, // Convert meters to miles
      pressure: Math.round((weatherData.main.pressure * 0.02953) * 100) / 100, // Convert hPa to inches
      uvIndex,
      airQuality: {
        aqi: this.convertAQIToUS(aqi, components),
        level: this.getAirQualityLevel(this.convertAQIToUS(aqi, components)),
        pm25: Math.round(components.pm2_5 * 10) / 10,
        pm10: Math.round(components.pm10 * 10) / 10,
        o3: Math.round(components.o3 * 10) / 10,
        no2: Math.round(components.no2 * 10) / 10,
      },
      lat: weatherData.coord.lat,
      lon: weatherData.coord.lon,
    };
  }

  private convertAQIToUS(europeanAQI: number, components: any): number {
    // Convert OpenWeather's European AQI (1-5) to US AQI (0-500) based on PM2.5
    const pm25 = components.pm2_5;
    
    if (pm25 <= 12.0) return Math.round((50 / 12.0) * pm25);
    if (pm25 <= 35.4) return Math.round(((100 - 51) / (35.4 - 12.1)) * (pm25 - 12.1) + 51);
    if (pm25 <= 55.4) return Math.round(((150 - 101) / (55.4 - 35.5)) * (pm25 - 35.5) + 101);
    if (pm25 <= 150.4) return Math.round(((200 - 151) / (150.4 - 55.5)) * (pm25 - 55.5) + 151);
    if (pm25 <= 250.4) return Math.round(((300 - 201) / (250.4 - 150.5)) * (pm25 - 150.5) + 201);
    return Math.round(((500 - 301) / (500.4 - 250.5)) * (pm25 - 250.5) + 301);
  }

  private getAirQualityLevel(aqi: number): string {
    if (aqi <= 50) return "Good";
    if (aqi <= 100) return "Moderate";
    if (aqi <= 150) return "Unhealthy for Sensitive Groups";
    if (aqi <= 200) return "Unhealthy";
    if (aqi <= 300) return "Very Unhealthy";
    return "Hazardous";
  }
}

export const weatherService = new WeatherService();