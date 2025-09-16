import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const NearbyExhibits = ({ 
  exhibits = [], 
  onExhibitClick, 
  onStartAudio, 
  isCollapsed = false,
  onToggleCollapse 
}) => {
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'current': return 'text-warning';
      case 'available': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'current': return 'Play';
      case 'available': return 'Circle';
      default: return 'Circle';
    }
  };

  return (
    <>
      {/* Desktop Sidebar */}
      <div className={`
        hidden md:block absolute top-4 right-20 z-20 transition-all duration-300
        ${isCollapsed ? 'w-12' : 'w-80'}
      `}>
        <div className="bg-card border border-border rounded-lg shadow-elevated h-96 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            {!isCollapsed && (
              <h3 className="font-medium text-card-foreground">Nearby Exhibits</h3>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              className="w-8 h-8"
            >
              <Icon name={isCollapsed ? 'ChevronLeft' : 'ChevronRight'} size={16} />
            </Button>
          </div>

          {/* Exhibits List */}
          {!isCollapsed && (
            <div className="flex-1 overflow-y-auto p-2">
              {exhibits?.length > 0 ? (
                <div className="space-y-2">
                  {exhibits?.map((exhibit) => (
                    <div
                      key={exhibit?.id}
                      className="p-3 rounded-lg border border-border hover:bg-muted transition-colors cursor-pointer"
                      onClick={() => onExhibitClick(exhibit)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={exhibit?.thumbnail || `https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=100&h=100&fit=crop`}
                            alt={exhibit?.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-2 mb-1">
                            <Icon 
                              name={getStatusIcon(exhibit?.status)} 
                              size={14} 
                              className={getStatusColor(exhibit?.status)} 
                            />
                            <h4 className="font-medium text-sm text-card-foreground truncate">
                              {exhibit?.name}
                            </h4>
                          </div>
                          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                            {exhibit?.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                              <Icon name={getExhibitIcon(exhibit?.category)} size={12} />
                              <span>{exhibit?.duration} min</span>
                              <span>•</span>
                              <span>{exhibit?.distance}m</span>
                            </div>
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
                                <Icon name="Play" size={10} className="mr-1" />
                                Audio
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center p-4">
                  <Icon name="MapPin" size={32} className="text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No nearby exhibits found
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      {/* Mobile Bottom Sheet */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-30">
        <div className={`
          bg-card border-t border-border transition-all duration-300
          ${isCollapsed ? 'h-16' : 'h-64'}
        `}>
          {/* Handle */}
          <div className="flex items-center justify-center p-2">
            <button
              onClick={onToggleCollapse}
              className="w-8 h-1 bg-muted-foreground/30 rounded-full"
            />
          </div>

          {/* Header */}
          <div className="flex items-center justify-between px-4 pb-2">
            <h3 className="font-medium text-card-foreground">
              Nearby Exhibits ({exhibits?.length})
            </h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleCollapse}
              className="w-8 h-8"
            >
              <Icon name={isCollapsed ? 'ChevronUp' : 'ChevronDown'} size={16} />
            </Button>
          </div>

          {/* Exhibits List */}
          {!isCollapsed && (
            <div className="flex-1 overflow-y-auto px-4 pb-4">
              {exhibits?.length > 0 ? (
                <div className="space-y-3">
                  {exhibits?.slice(0, 3)?.map((exhibit) => (
                    <div
                      key={exhibit?.id}
                      className="flex items-center space-x-3 p-2 rounded-lg border border-border hover:bg-muted transition-colors"
                      onClick={() => onExhibitClick(exhibit)}
                    >
                      <div className="w-10 h-10 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={exhibit?.thumbnail || `https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=100&h=100&fit=crop`}
                          alt={exhibit?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <Icon 
                            name={getStatusIcon(exhibit?.status)} 
                            size={12} 
                            className={getStatusColor(exhibit?.status)} 
                          />
                          <h4 className="font-medium text-sm text-card-foreground truncate">
                            {exhibit?.name}
                          </h4>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">
                            {exhibit?.duration} min • {exhibit?.distance}m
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
                              <Icon name="Play" size={10} />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <Icon name="MapPin" size={24} className="text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">
                    No nearby exhibits found
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default NearbyExhibits;