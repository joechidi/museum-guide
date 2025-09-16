import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ExhibitList = ({ exhibits }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-card-foreground">
          Tour Stops ({exhibits?.length})
        </h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Route" size={16} />
          <span>Follow the suggested route</span>
        </div>
      </div>
      <div className="space-y-4">
        {exhibits?.map((exhibit, index) => (
          <div key={exhibit?.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
            {/* Stop Number */}
            <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
              {index + 1}
            </div>

            {/* Exhibit Image */}
            <div className="flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden">
              <Image
                src={exhibit?.thumbnail}
                alt={exhibit?.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Exhibit Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-card-foreground truncate pr-2">
                  {exhibit?.title}
                </h3>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground flex-shrink-0">
                  <Icon name="Clock" size={12} />
                  <span>{exhibit?.duration}</span>
                </div>
              </div>
              
              <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                {exhibit?.description}
              </p>
              
              {/* Exhibit Tags */}
              <div className="flex flex-wrap gap-1">
                {exhibit?.tags?.slice(0, 3)?.map((tag, tagIndex) => (
                  <span
                    key={tagIndex}
                    className="inline-block px-2 py-1 bg-accent/10 text-accent text-xs rounded-md"
                  >
                    {tag}
                  </span>
                ))}
                {exhibit?.tags?.length > 3 && (
                  <span className="text-xs text-muted-foreground">
                    +{exhibit?.tags?.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Location Indicator */}
            <div className="flex-shrink-0">
              <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                <Icon name="MapPin" size={16} className="text-muted-foreground" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Route Info */}
      <div className="mt-6 p-4 bg-muted/30 rounded-lg">
        <div className="flex items-center space-x-2 text-sm">
          <Icon name="Info" size={16} className="text-primary" />
          <span className="text-muted-foreground">
            This tour follows a suggested route for optimal flow. You can visit exhibits in any order you prefer.
          </span>
        </div>
      </div>
    </div>
  );
};

export default ExhibitList;