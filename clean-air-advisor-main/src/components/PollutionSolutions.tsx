import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TreePine, 
  Car, 
  Recycle, 
  Home, 
  Factory, 
  Users,
  Lightbulb,
  Bus,
  Wind,
  Leaf
} from "lucide-react";

const PollutionSolutions = () => {
  // Mock data - would be based on actual air quality levels
  const currentAQI = 78; // Moderate level
  
  const getSolutionsForAQI = (aqi: number) => {
    if (aqi <= 50) {
      return {
        level: "Excellent",
        color: "air-excellent",
        urgency: "maintenance",
        solutions: [
          {
            category: "Maintain Clean Air",
            icon: TreePine,
            actions: [
              "Continue supporting local green initiatives and tree planting programs",
              "Maintain energy-efficient practices in your home and workplace",
              "Use public transportation or walk/bike when possible to keep emissions low",
              "Support renewable energy sources and green building practices"
            ]
          }
        ]
      };
    } else if (aqi <= 100) {
      return {
        level: "Good", 
        color: "air-good",
        urgency: "preventive",
        solutions: [
          {
            category: "Transportation Solutions",
            icon: Car,
            actions: [
              "Use public transportation, carpool, or bike for short trips",
              "Consider electric or hybrid vehicles for your next car purchase", 
              "Combine errands into single trips to reduce overall vehicle emissions",
              "Support expansion of public transit and bike lanes in your community"
            ]
          },
          {
            category: "Home & Energy",
            icon: Home,
            actions: [
              "Switch to LED lighting and energy-efficient appliances",
              "Improve home insulation to reduce heating/cooling energy needs",
              "Consider solar panels or green energy providers",
              "Plant trees around your property to absorb CO₂ and filter air"
            ]
          }
        ]
      };
    } else if (aqi <= 150) {
      return {
        level: "Moderate",
        color: "air-moderate", 
        urgency: "active",
        solutions: [
          {
            category: "Immediate Transportation Actions",
            icon: Bus,
            actions: [
              "Switch to public transportation, walking, or cycling immediately",
              "Avoid unnecessary car trips and combine errands efficiently",
              "Encourage carpooling and ride-sharing in your community",
              "Advocate for electric bus systems and improved public transit"
            ]
          },
          {
            category: "Industrial & Community Solutions",
            icon: Factory,
            actions: [
              "Support businesses that use clean energy and sustainable practices",
              "Advocate for stricter emissions standards for local industries",
              "Promote urban planning that reduces traffic congestion",
              "Encourage local government to implement low-emission zones"
            ]
          },
          {
            category: "Home Energy Efficiency",
            icon: Lightbulb,
            actions: [
              "Upgrade to high-efficiency HVAC systems and water heaters",
              "Use smart thermostats to optimize energy consumption",
              "Install solar panels or choose renewable energy providers",
              "Seal air leaks and improve insulation to reduce energy waste"
            ]
          },
          {
            category: "Green Infrastructure",
            icon: TreePine,
            actions: [
              "Plant native trees and create green spaces to filter air naturally",
              "Support urban forestry programs and green roof initiatives",
              "Create community gardens that absorb CO₂ and reduce urban heat",
              "Advocate for green building standards in new construction"
            ]
          }
        ]
      };
    } else if (aqi <= 200) {
      return {
        level: "Poor",
        color: "air-poor",
        urgency: "critical",
        solutions: [
          {
            category: "Emergency Transportation Measures",
            icon: Car,
            actions: [
              "Implement immediate car-free days in high pollution areas",
              "Restrict heavy-duty vehicle traffic during peak pollution hours",
              "Establish emergency public transportation subsidies",
              "Create temporary bike-sharing programs for essential trips"
            ]
          },
          {
            category: "Industrial Intervention",
            icon: Factory,
            actions: [
              "Demand immediate emissions reductions from local industries",
              "Implement emergency air quality monitoring at all industrial sites",
              "Require industrial facilities to switch to cleaner fuel sources",
              "Establish temporary restrictions on high-emission industrial activities"
            ]
          }
        ]
      };
    } else {
      return {
        level: "Severe",
        color: "air-severe", 
        urgency: "emergency",
        solutions: [
          {
            category: "Emergency Response Protocol",
            icon: Wind,
            actions: [
              "Implement immediate vehicle restrictions and emissions controls",
              "Shut down high-polluting industrial operations temporarily",
              "Deploy emergency air filtration systems in public spaces",
              "Establish emergency clean air shelters for vulnerable populations"
            ]
          }
        ]
      };
    }
  };

  const solutionData = getSolutionsForAQI(currentAQI);

  return (
    <section className="py-16 bg-muted/20" id="solutions">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Pollution Control Solutions
          </h2>
          <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">
            Based on the current air quality level in Los Angeles, CA, here are targeted 
            actions you can take to help improve air quality in your community.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Badge 
              variant="secondary" 
              className={`text-${solutionData.color} bg-${solutionData.color}/10 px-4 py-2 text-lg`}
            >
              AQI: {currentAQI} - {solutionData.level}
            </Badge>
            <Badge 
              variant={solutionData.urgency === 'emergency' ? 'destructive' : 'outline'}
              className="px-4 py-2 text-lg"
            >
              {solutionData.urgency === 'emergency' ? 'Emergency Action' : 
               solutionData.urgency === 'critical' ? 'Critical Action Needed' :
               solutionData.urgency === 'active' ? 'Active Measures Required' : 
               'Preventive Measures'}
            </Badge>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {solutionData.solutions.map((solution, index) => (
            <Card key={index} className="p-8 shadow-warning hover-lift">
              <div className="flex items-center space-x-3 mb-6">
                <div className={`w-12 h-12 bg-${solutionData.color}/20 rounded-full flex items-center justify-center`}>
                  <solution.icon className={`h-6 w-6 text-${solutionData.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  {solution.category}
                </h3>
              </div>
              
              <div className="space-y-4">
                {solution.actions.map((action, actionIndex) => (
                  <div key={actionIndex} className="flex items-start space-x-3 p-4 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`w-2 h-2 bg-${solutionData.color} rounded-full mt-2 flex-shrink-0`}></div>
                    <p className="text-foreground leading-relaxed">{action}</p>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-6 border-t">
                <Button className="w-full hover-lift bg-primary">
                  <Users className="h-4 w-4 mr-2" />
                  Join Community Action
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Community Resources */}
        <div className="mt-16">
          <Card className="p-8 bg-gradient-clean shadow-clean">
            <div className="text-center mb-8">
              <Leaf className="h-16 w-16 text-primary mx-auto mb-4 animate-float" />
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Community Impact Programs
              </h3>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Join local initiatives that are making a real difference in air quality improvement.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-card/70 rounded-lg hover-lift">
                <TreePine className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Tree Planting Initiative</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Plant 1,000 trees in urban areas to improve air filtration and reduce CO₂.
                </p>
                <Button variant="outline" size="sm">Learn More</Button>
              </div>
              
              <div className="text-center p-6 bg-card/70 rounded-lg hover-lift">
                <Recycle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Clean Energy Co-op</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Join community solar and wind energy programs to reduce emissions.
                </p>
                <Button variant="outline" size="sm">Join Now</Button>
              </div>
              
              <div className="text-center p-6 bg-card/70 rounded-lg hover-lift">
                <Bus className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="font-semibold text-foreground mb-2">Green Commute Network</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Connect with others for carpooling, biking, and public transit advocacy.
                </p>
                <Button variant="outline" size="sm">Connect</Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PollutionSolutions;