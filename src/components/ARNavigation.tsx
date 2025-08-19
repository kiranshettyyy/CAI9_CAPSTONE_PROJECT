import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowUp, Camera, Navigation2, Target, Clock, MapPin, Zap } from "lucide-react";

interface ARDirection {
  direction: string;
  distance: string;
  instruction: string;
  nextFacility: string;
}

const mockDirections: ARDirection[] = [
  { direction: "straight", distance: "15m", instruction: "Continue straight ahead", nextFacility: "Food Court" },
  { direction: "left", distance: "8m", instruction: "Turn left at the information desk", nextFacility: "Platform 2" },
  { direction: "right", distance: "12m", instruction: "Turn right towards the exit", nextFacility: "Main Exit" },
];

export const ARNavigation = () => {
  const [isARActive, setIsARActive] = useState(false);
  const [currentDirection, setCurrentDirection] = useState(0);
  const [walkingTime, setWalkingTime] = useState("3 min");
  const [remainingDistance, setRemainingDistance] = useState("45m");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isARActive) {
      interval = setInterval(() => {
        setCurrentDirection((prev) => (prev + 1) % mockDirections.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [isARActive]);

  const direction = mockDirections[currentDirection];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">AR Navigation</h2>
          <p className="text-muted-foreground">Enhanced reality directions</p>
        </div>
        <Button
          variant={isARActive ? "default" : "outline"}
          onClick={() => setIsARActive(!isARActive)}
          className={isARActive ? "bg-accent hover:bg-accent/90" : ""}
        >
          <Camera className="h-4 w-4 mr-2" />
          {isARActive ? "AR Active" : "Start AR"}
        </Button>
      </div>

      {/* AR Camera View Simulation */}
      <Card className="relative aspect-[4/3] bg-gradient-to-b from-primary/5 to-primary/20 border-2 border-primary/30 overflow-hidden">
        {isARActive ? (
          <>
            {/* Simulated camera feed background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_hsl(var(--primary))_0.5px,_transparent_0.5px)] [background-size:40px_40px] opacity-20" />
            
            {/* AR Direction Arrow */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-16 h-16 bg-accent/90 rounded-full flex items-center justify-center shadow-ar animate-pulse">
                  <ArrowUp className="h-8 w-8 text-accent-foreground transform rotate-0" />
                </div>
                <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-accent/90 px-3 py-1 rounded-full">
                  <span className="text-sm font-medium text-accent-foreground">{direction.distance}</span>
                </div>
              </div>
            </div>

            {/* AR Facility Indicators */}
            <div className="absolute top-6 right-6">
              <div className="bg-success/90 px-3 py-2 rounded-lg flex items-center gap-2">
                <Target className="h-4 w-4 text-success-foreground" />
                <span className="text-sm font-medium text-success-foreground">Food Court</span>
              </div>
            </div>

            <div className="absolute bottom-6 left-6">
              <div className="bg-info/90 px-3 py-2 rounded-lg flex items-center gap-2">
                <Navigation2 className="h-4 w-4 text-info-foreground" />
                <span className="text-sm font-medium text-info-foreground">Platform 2</span>
              </div>
            </div>

            {/* AR Instruction Overlay */}
            <Card className="absolute bottom-4 left-4 right-4 p-4 bg-card/95 backdrop-blur-sm border shadow-ar">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-lg mb-1">{direction.instruction}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {remainingDistance} remaining
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {walkingTime} walk
                    </div>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/30">
                  <Zap className="h-3 w-3 mr-1" />
                  Active
                </Badge>
              </div>
            </Card>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <Camera className="h-16 w-16 text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">AR Navigation Ready</h3>
            <p className="text-muted-foreground mb-6">
              Point your camera to see real-time directions overlaid on your station view
            </p>
            <Button onClick={() => setIsARActive(true)} className="bg-accent hover:bg-accent/90">
              <Camera className="h-4 w-4 mr-2" />
              Activate AR Mode
            </Button>
          </div>
        )}
      </Card>

      {/* Navigation Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Navigation2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Next Direction</p>
              <p className="text-sm text-muted-foreground">{direction.instruction}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
              <Clock className="h-5 w-5 text-accent" />
            </div>
            <div>
              <p className="font-medium">Estimated Time</p>
              <p className="text-sm text-muted-foreground">{walkingTime} remaining</p>
            </div>
          </div>
        </Card>

        <Card className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Target className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="font-medium">Destination</p>
              <p className="text-sm text-muted-foreground">{direction.nextFacility}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};