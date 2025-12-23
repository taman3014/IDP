import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Settings, Key, ExternalLink, Eye, EyeOff } from "lucide-react";
import { weatherService } from "@/services/weatherService";
import { useToast } from "@/hooks/use-toast";

interface ApiKeySettingsProps {
  onApiKeySet?: () => void;
}

const ApiKeySettings = ({ onApiKeySet }: ApiKeySettingsProps) => {
  const [apiKey, setApiKey] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const { toast } = useToast();

  const currentApiKey = weatherService.getApiKey();

  const handleSaveApiKey = () => {
    if (!apiKey.trim()) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Please enter your OpenWeather API key",
      });
      return;
    }

    weatherService.setApiKey(apiKey.trim());
    toast({
      title: "Success",
      description: "API key saved successfully!",
    });
    setIsOpen(false);
    setApiKey("");
    onApiKeySet?.();
  };

  const handleRemoveApiKey = () => {
    weatherService.removeApiKey();
    toast({
      title: "API Key Removed",
      description: "You'll need to add a new API key to see real weather data",
    });
    setIsOpen(false);
    onApiKeySet?.();
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="hover-lift">
          <Settings className="h-4 w-4 mr-2" />
          API Settings
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Key className="h-5 w-5" />
            OpenWeather API Settings
          </DialogTitle>
          <DialogDescription>
            Add your OpenWeather API key to get real-time weather and air quality data
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6">
          {currentApiKey && (
            <Card className="p-4 bg-primary/5 border-primary/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Current API Key</p>
                  <p className="text-xs text-muted-foreground font-mono">
                    {showKey ? currentApiKey : `${currentApiKey.slice(0, 8)}...${currentApiKey.slice(-4)}`}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowKey(!showKey)}
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </Card>
          )}

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="api-key">
                {currentApiKey ? "Update API Key" : "Enter API Key"}
              </Label>
              <Input
                id="api-key"
                placeholder="Enter your OpenWeather API key..."
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                type={showKey ? "text" : "password"}
              />
            </div>

            <div className="rounded-lg bg-muted/50 p-4 space-y-3">
              <h4 className="text-sm font-medium">Don't have an API key?</h4>
              <p className="text-xs text-muted-foreground">
                Get your free OpenWeather API key to access real-time weather data
              </p>
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={() => window.open('https://openweathermap.org/api', '_blank')}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Get API Key
              </Button>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={handleSaveApiKey} className="flex-1">
              {currentApiKey ? "Update Key" : "Save Key"}
            </Button>
            {currentApiKey && (
              <Button variant="destructive" onClick={handleRemoveApiKey}>
                Remove
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ApiKeySettings;