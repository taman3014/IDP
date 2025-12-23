import { Button } from "@/components/ui/button";
import { Leaf, Wind, Globe } from "lucide-react";
import ApiKeySettings from "./ApiKeySettings";

const Header = () => {
  return (
    <header className="w-full border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Leaf className="h-8 w-8 text-primary animate-pulse-glow" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-air-excellent rounded-full animate-pulse"></div>
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">AirGuard</h1>
            <p className="text-xs text-muted-foreground">Pollution Control Solutions</p>
          </div>
        </div>
        
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#weather" className="text-foreground/80 hover:text-primary transition-colors">
            Weather
          </a>
          <a href="#solutions" className="text-foreground/80 hover:text-primary transition-colors">
            Solutions
          </a>
          <a href="#about" className="text-foreground/80 hover:text-primary transition-colors">
            About
          </a>
        </nav>
        
        <div className="flex items-center space-x-2">
          <ApiKeySettings />
          <Button variant="outline" size="sm" className="hover-lift">
            <Globe className="h-4 w-4 mr-2" />
            Global Data
          </Button>
          <Button size="sm" className="hover-lift bg-gradient-clean">
            <Wind className="h-4 w-4 mr-2" />
            Live Updates
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;