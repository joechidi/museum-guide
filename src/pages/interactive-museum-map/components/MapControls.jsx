import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapControls = ({ 
  onZoomIn, 
  onZoomOut, 
  onResetLocation, 
  onToggleFloor, 
  currentFloor,
  onToggleLayer,
  activeLayers 
}) => {
  const floors = [
    { id: 'ground', label: 'Ground Floor', icon: 'Building' },
    { id: 'first', label: 'First Floor', icon: 'Building2' },
    { id: 'second', label: 'Second Floor', icon: 'Building2' }
  ];

  const layers = [
    { id: 'exhibits', label: 'Exhibits', icon: 'MapPin', color: 'text-primary' },
    { id: 'tours', label: 'Tour Routes', icon: 'Route', color: 'text-secondary' },
    { id: 'accessibility', label: 'Accessibility', icon: 'Accessibility', color: 'text-accent' },
    { id: 'facilities', label: 'Facilities', icon: 'Home', color: 'text-success' }
  ];

  return (
    <>
      {/* Desktop Controls */}
      <div className="hidden md:block absolute top-4 right-4 z-20">
        <div className="bg-card border border-border rounded-lg shadow-elevated p-2 space-y-2">
          {/* Zoom Controls */}
          <div className="flex flex-col space-y-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={onZoomIn}
              title="Zoom In"
              className="w-10 h-10"
            >
              <Icon name="Plus" size={18} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onZoomOut}
              title="Zoom Out"
              className="w-10 h-10"
            >
              <Icon name="Minus" size={18} />
            </Button>
          </div>

          <div className="border-t border-border pt-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onResetLocation}
              title="Reset to Current Location"
              className="w-10 h-10"
            >
              <Icon name="Locate" size={18} />
            </Button>
          </div>
        </div>
      </div>
      {/* Floor Controls */}
      <div className="hidden md:block absolute top-4 left-4 z-20">
        <div className="bg-card border border-border rounded-lg shadow-elevated p-2">
          <div className="text-xs font-medium text-muted-foreground mb-2 px-2">Floor</div>
          <div className="space-y-1">
            {floors?.map((floor) => (
              <Button
                key={floor?.id}
                variant={currentFloor === floor?.id ? "default" : "ghost"}
                size="sm"
                onClick={() => onToggleFloor(floor?.id)}
                className="w-full justify-start"
              >
                <Icon name={floor?.icon} size={14} className="mr-2" />
                {floor?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Layer Controls */}
      <div className="hidden md:block absolute bottom-4 left-4 z-20">
        <div className="bg-card border border-border rounded-lg shadow-elevated p-3">
          <div className="text-xs font-medium text-muted-foreground mb-3">Map Layers</div>
          <div className="space-y-2">
            {layers?.map((layer) => (
              <label key={layer?.id} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeLayers?.includes(layer?.id)}
                  onChange={() => onToggleLayer(layer?.id)}
                  className="w-4 h-4 text-primary bg-background border-border rounded focus:ring-primary focus:ring-2"
                />
                <Icon name={layer?.icon} size={14} className={layer?.color} />
                <span className="text-sm text-card-foreground">{layer?.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
      {/* Mobile Controls */}
      <div className="md:hidden absolute bottom-20 right-4 z-20">
        <div className="bg-card border border-border rounded-lg shadow-elevated p-2">
          <div className="flex flex-col space-y-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onZoomIn}
              className="w-12 h-12"
            >
              <Icon name="Plus" size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onZoomOut}
              className="w-12 h-12"
            >
              <Icon name="Minus" size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onResetLocation}
              className="w-12 h-12"
            >
              <Icon name="Locate" size={20} />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default MapControls;