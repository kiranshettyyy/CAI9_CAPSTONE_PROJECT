import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { StationMap } from "@/components/StationMap";
import { ARNavigation } from "@/components/ARNavigation";
import { FacilitySearch } from "@/components/FacilitySearch";
import { AlertsPanel } from "@/components/AlertsPanel";
import heroImage from "@/assets/railway-station-hero.jpg";

const Index = () => {
  const [activeView, setActiveView] = useState<'map' | 'ar' | 'search' | 'alerts'>('map');

  const renderActiveView = () => {
    switch (activeView) {
      case 'map':
        return <StationMap />;
      case 'ar':
        return <ARNavigation />;
      case 'search':
        return <FacilitySearch />;
      case 'alerts':
        return <AlertsPanel />;
      default:
        return <StationMap />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-station-secondary">
      {/* Hero Section */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img 
          src={heroImage} 
          alt="Modern railway station interior"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/40 to-primary/60" />
        <div className="absolute inset-0 flex items-end">
          <div className="p-6 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Railway Navigator</h1>
            <p className="text-lg opacity-90">Smart navigation for modern stations</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        <div className="space-y-6">
          <Navigation activeView={activeView} onViewChange={setActiveView} />
          
          <main className="min-h-[600px]">
            {renderActiveView()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;
