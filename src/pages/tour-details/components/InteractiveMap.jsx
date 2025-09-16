import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InteractiveMap = ({ tour, exhibits }) => {
  const [selectedExhibit, setSelectedExhibit] = useState(null);
  const [mapView, setMapView] = useState('floor'); // 'floor' or 'route'

  // Mock coordinates for museum layout
  const museumCenter = { lat: 40.7829, lng: -73.9654 }; // Metropolitan Museum coordinates

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-card-foreground">
          Museum Map & Route
        </h2>
        
        {/* Map View Toggle */}
        <div className="flex items-center space-x-2">
          <Button
            variant={mapView === 'floor' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMapView('floor')}
          >
            Floor Plan
          </Button>
          <Button
            variant={mapView === 'route' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMapView('route')}
          >
            Tour Route
          </Button>
        </div>
      </div>
      {/* Map Container */}
      <div className="relative">
        {/* Google Maps Embed */}
        <div className="w-full h-64 md:h-80 rounded-lg overflow-hidden bg-muted">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title={tour?.museum}
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${museumCenter?.lat},${museumCenter?.lng}&z=16&output=embed`}
            className="border-0"
          />
        </div>

        {/* Map Overlay Controls */}
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-2">
          <div className="flex flex-col space-y-2">
            <Button variant="ghost" size="icon" className="w-8 h-8">
              <Icon name="Plus" size={16} />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8">
              <Icon name="Minus" size={16} />
            </Button>
            <Button variant="ghost" size="icon" className="w-8 h-8">
              <Icon name="RotateCcw" size={16} />
            </Button>
          </div>
        </div>

        {/* Legend */}
        <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-3">
          <div className="space-y-2 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span>Tour Stops</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span>Current Location</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-1 bg-success rounded"></div>
              <span>Suggested Route</span>
            </div>
          </div>
        </div>
      </div>
      {/* Exhibit Markers List */}
      <div className="mt-6">
        <h3 className="text-lg font-medium text-card-foreground mb-4">Tour Stops on Map</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {exhibits?.slice(0, 6)?.map((exhibit, index) => (
            <div 
              key={exhibit?.id}
              className={`
                flex items-center space-x-3 p-3 rounded-lg border cursor-pointer transition-all
                ${selectedExhibit === exhibit?.id 
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }
              `}
              onClick={() => setSelectedExhibit(exhibit?.id)}
            >
              {/* Stop Number */}
              <div className={`
                flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                ${selectedExhibit === exhibit?.id 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted text-muted-foreground'
                }
              `}>
                {index + 1}
              </div>

              {/* Exhibit Info */}
              <div className="flex-1 min-w-0">
                <p className="font-medium text-card-foreground text-sm truncate">
                  {exhibit?.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  Floor {exhibit?.floor} • {exhibit?.section}
                </p>
              </div>

              {/* Location Icon */}
              <Icon 
                name="MapPin" 
                size={16} 
                className={selectedExhibit === exhibit?.id ? 'text-primary' : 'text-muted-foreground'} 
              />
            </div>
          ))}
        </div>

        {exhibits?.length > 6 && (
          <div className="mt-4 text-center">
            <Button variant="outline" size="sm">
              View All {exhibits?.length} Stops
            </Button>
          </div>
        )}
      </div>
      {/* Navigation Instructions */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Navigation" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-card-foreground mb-1">Navigation Tips</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Follow the suggested route for optimal flow</li>
              <li>• Use museum signs and floor maps for additional guidance</li>
              <li>• Ask museum staff for assistance if needed</li>
              <li>• Allow extra time for crowded areas</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveMap;