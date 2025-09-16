import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TourDescription = ({ tour }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayPreview = () => {
    setIsPlaying(!isPlaying);
    // In real app, this would control audio playback
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-heading font-semibold text-card-foreground">
          About This Tour
        </h2>
        
        {/* Audio Preview */}
        <Button
          variant="outline"
          size="sm"
          onClick={handlePlayPreview}
          iconName={isPlaying ? "Pause" : "Play"}
          iconPosition="left"
        >
          Preview Audio
        </Button>
      </div>
      {/* Description */}
      <div className="prose prose-sm max-w-none mb-6">
        <p className="text-muted-foreground leading-relaxed">
          {isExpanded ? tour?.fullDescription : tour?.shortDescription}
        </p>
        
        {tour?.fullDescription?.length > tour?.shortDescription?.length && (
          <Button
            variant="link"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-0 h-auto font-medium"
          >
            {isExpanded ? "Show Less" : "Read More"}
          </Button>
        )}
      </div>
      {/* Highlights */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-card-foreground mb-3">Tour Highlights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {tour?.highlights?.map((highlight, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center mt-0.5">
                <Icon name="Check" size={14} className="text-primary" />
              </div>
              <span className="text-sm text-muted-foreground">{highlight}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Educational Objectives */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-card-foreground mb-3">What You'll Learn</h3>
        <div className="space-y-2">
          {tour?.learningObjectives?.map((objective, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="BookOpen" size={16} className="text-accent mt-0.5 flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{objective}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Accessibility Features */}
      {tour?.accessibilityFeatures?.length > 0 && (
        <div className="border-t border-border pt-4">
          <h3 className="text-lg font-medium text-card-foreground mb-3">Accessibility Features</h3>
          <div className="flex flex-wrap gap-2">
            {tour?.accessibilityFeatures?.map((feature, index) => (
              <span
                key={index}
                className="inline-flex items-center px-3 py-1 rounded-full bg-success/10 text-success text-xs font-medium"
              >
                <Icon name="Shield" size={12} className="mr-1" />
                {feature}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TourDescription;