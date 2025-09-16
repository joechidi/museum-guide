import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LocationSuggestions = ({ suggestions, onSelectMuseum, onViewAllNearby }) => {
  if (!suggestions || suggestions?.length === 0) return null;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-soft">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="MapPin" size={20} className="text-primary" />
          <h3 className="font-heading font-semibold text-lg text-card-foreground">
            Museums Near You
          </h3>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onViewAllNearby}
          className="text-primary hover:text-primary/80"
        >
          View All
        </Button>
      </div>
      {/* Suggestions Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {suggestions?.map((museum) => (
          <div
            key={museum?.id}
            className="group bg-background border border-border rounded-lg overflow-hidden hover:shadow-soft transition-all duration-museum ease-museum cursor-pointer"
            onClick={() => onSelectMuseum(museum?.id)}
          >
            {/* Museum Image */}
            <div className="relative aspect-video overflow-hidden bg-muted">
              <Image
                src={museum?.image}
                alt={museum?.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-museum ease-museum"
              />
              
              {/* Distance Badge */}
              <div className="absolute top-2 right-2">
                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-background/80 backdrop-blur-sm text-foreground">
                  <Icon name="MapPin" size={10} className="mr-1" />
                  {museum?.distance}
                </span>
              </div>
            </div>

            {/* Museum Info */}
            <div className="p-4">
              <h4 className="font-medium text-card-foreground mb-1 group-hover:text-primary transition-colors duration-museum">
                {museum?.name}
              </h4>
              <p className="text-xs text-muted-foreground mb-2">
                {museum?.address}
              </p>
              
              {/* Stats */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center">
                  <Icon name="Clock" size={12} className="mr-1" />
                  <span>{museum?.walkTime} walk</span>
                </div>
                <div className="flex items-center">
                  <Icon name="Headphones" size={12} className="mr-1" />
                  <span>{museum?.tourCount} tours</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Location Permission Notice */}
      <div className="mt-4 p-3 bg-accent/10 border border-accent/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="Info" size={16} className="text-accent-foreground mt-0.5 flex-shrink-0" />
          <div className="text-xs text-accent-foreground">
            <p className="font-medium mb-1">Location-based suggestions</p>
            <p>We use your location to show nearby museums and provide walking directions. You can disable this in your browser settings.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationSuggestions;