import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Map, Camera, Search, Clock, Menu, Bell } from "lucide-react";

interface NavigationProps {
  activeView: 'map' | 'ar' | 'search' | 'alerts';
  onViewChange: (view: 'map' | 'ar' | 'search' | 'alerts') => void;
}

export const Navigation = ({ activeView, onViewChange }: NavigationProps) => {
  const [notificationCount] = useState(3);

  const navItems = [
    { id: 'map' as const, label: 'Station Map', icon: Map },
    { id: 'ar' as const, label: 'AR Navigate', icon: Camera },
    { id: 'search' as const, label: 'Find Facilities', icon: Search },
    { id: 'alerts' as const, label: 'Alerts', icon: Bell },
  ];

  return (
    <Card className="sticky top-4 z-50 bg-card/95 backdrop-blur-sm border shadow-station">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold text-primary">Railway Navigator</h1>
            <p className="text-sm text-muted-foreground">Central Station • Terminal A</p>
          </div>
          <Button variant="ghost" size="sm">
            <Menu className="h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                onClick={() => onViewChange(item.id)}
                className={`relative h-auto p-3 flex flex-col gap-2 ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-facility' 
                    : 'hover:bg-accent/10 hover:text-accent'
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs font-medium">{item.label}</span>
                
                {item.id === 'alerts' && notificationCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center text-xs font-bold">
                    {notificationCount}
                  </div>
                )}
              </Button>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>Next train: 8 min</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
            <span>GPS Active</span>
          </div>
        </div>
      </div>
    </Card>
  );
};