import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TourProgress = ({ 
  currentTour, 
  onContinueTour, 
  onPauseTour, 
  onEndTour,
  isVisible = false 
}) => {
  if (!isVisible || !currentTour) return null;

  const progressPercentage = (currentTour?.completedStops / currentTour?.totalStops) * 100;

  return (
    <>
      {/* Desktop Progress Bar */}
      <div className="hidden md:block fixed bottom-4 left-1/2 transform -translate-x-1/2 z-30">
        <div className="bg-card border border-border rounded-lg shadow-elevated p-4 w-96">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                <Icon name="Route" size={18} />
              </div>
              <div>
                <h4 className="font-medium text-sm text-card-foreground">
                  {currentTour?.name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {currentTour?.completedStops} of {currentTour?.totalStops} stops completed
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={onPauseTour}
                className="w-8 h-8"
                title="Pause Tour"
              >
                <Icon name="Pause" size={14} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onEndTour}
                className="w-8 h-8"
                title="End Tour"
              >
                <Icon name="X" size={14} />
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2 mb-3">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Tour Stats */}
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={12} />
                <span>{currentTour?.estimatedTime} min remaining</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={12} />
                <span>{currentTour?.nextStop}</span>
              </div>
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={onContinueTour}
              className="h-7 px-3"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
      {/* Mobile Progress Bar */}
      <div className="md:hidden fixed top-16 left-0 right-0 z-30">
        <div className="bg-card border-b border-border p-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center">
                <Icon name="Route" size={14} />
              </div>
              <div>
                <h4 className="font-medium text-sm text-card-foreground">
                  {currentTour?.name}
                </h4>
                <p className="text-xs text-muted-foreground">
                  {currentTour?.completedStops}/{currentTour?.totalStops} stops
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={onPauseTour}
                className="w-8 h-8"
              >
                <Icon name="Pause" size={14} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onEndTour}
                className="w-8 h-8"
              >
                <Icon name="X" size={14} />
              </Button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-1.5 mb-2">
            <div 
              className="bg-primary h-1.5 rounded-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>

          {/* Quick Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 text-xs text-muted-foreground">
              <span>{currentTour?.estimatedTime} min left</span>
              <span>•</span>
              <span>Next: {currentTour?.nextStop}</span>
            </div>
            <Button
              variant="default"
              size="xs"
              onClick={onContinueTour}
              className="h-6 px-2"
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default TourProgress;