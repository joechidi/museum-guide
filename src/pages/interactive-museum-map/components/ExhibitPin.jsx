import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ExhibitPin = ({ 
  exhibit, 
  position, 
  isActive = false, 
  onExhibitClick,
  onStartAudio,
  showPreview = false 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getExhibitIcon = (category) => {
    const iconMap = {
      'ancient': 'Pyramid',
      'art': 'Palette',
      'science': 'Microscope',
      'history': 'Clock',
      'nature': 'Leaf',
      'technology': 'Cpu',
      'culture': 'Globe'
    };
    return iconMap?.[category] || 'MapPin';
  };

  const getPinColor = (status) => {
    if (isActive) return 'bg-primary text-primary-foreground';
    if (status === 'completed') return 'bg-success text-success-foreground';
    if (status === 'current') return 'bg-warning text-warning-foreground';
    return 'bg-card text-card-foreground border-2 border-primary';
  };

  return (
    <div 
      className="absolute transform -translate-x-1/2 -translate-y-1/2 z-10"
      style={{ left: `${position?.x}%`, top: `${position?.y}%` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Pin */}
      <button
        onClick={() => onExhibitClick(exhibit)}
        className={`
          w-10 h-10 rounded-full shadow-elevated transition-all duration-200 hover:scale-110
          ${getPinColor(exhibit?.status)}
          ${isActive ? 'ring-4 ring-primary/30' : ''}
        `}
      >
        <Icon 
          name={getExhibitIcon(exhibit?.category)} 
          size={20} 
          className="mx-auto"
        />
      </button>
      {/* Pulse Animation for Current Exhibit */}
      {exhibit?.status === 'current' && (
        <div className="absolute inset-0 rounded-full bg-warning animate-ping opacity-30" />
      )}
      {/* Preview Card */}
      {(isHovered || showPreview) && (
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-64 bg-popover border border-border rounded-lg shadow-elevated p-3 z-20">
          <div className="flex items-start space-x-3">
            <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
              <img
                src={exhibit?.thumbnail || `https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=100&h=100&fit=crop`}
                alt={exhibit?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-sm text-popover-foreground truncate">
                {exhibit?.name}
              </h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                {exhibit?.description}
              </p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-muted-foreground">
                  {exhibit?.duration} min
                </span>
                {exhibit?.hasAudio && (
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={(e) => {
                      e?.stopPropagation();
                      onStartAudio(exhibit);
                    }}
                    className="h-6 px-2"
                  >
                    <Icon name="Play" size={12} className="mr-1" />
                    Audio
                  </Button>
                )}
              </div>
            </div>
          </div>
          
          {/* Arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-popover" />
        </div>
      )}
    </div>
  );
};

export default ExhibitPin;