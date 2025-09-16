import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TourCard = ({ tour, onFavorite, onDownload, onStartTour }) => {
  const navigate = useNavigate();
  const [isImageLoading, setIsImageLoading] = useState(true);

  const handleCardClick = () => {
    navigate('/tour-details', { state: { tourId: tour?.id } });
  };

  const handleFavorite = (e) => {
    e?.stopPropagation();
    onFavorite(tour?.id);
  };

  const handleDownload = (e) => {
    e?.stopPropagation();
    onDownload(tour?.id);
  };

  const handleStartTour = (e) => {
    e?.stopPropagation();
    onStartTour(tour?.id);
  };

  const getDifficultyColor = (level) => {
    switch (level) {
      case 'Easy': return 'text-success bg-success/10';
      case 'Medium': return 'text-warning bg-warning/10';
      case 'Hard': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div 
      className="group bg-card border border-border rounded-lg overflow-hidden shadow-soft hover:shadow-elevated transition-all duration-museum ease-museum cursor-pointer"
      onClick={handleCardClick}
    >
      {/* Tour Image */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={tour?.image}
          alt={tour?.title}
          className={`w-full h-full object-cover transition-all duration-museum ease-museum group-hover:scale-105 ${
            isImageLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={() => setIsImageLoading(false)}
        />
        
        {/* Overlay Actions */}
        <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-museum">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleFavorite}
            className="w-8 h-8 bg-background/80 backdrop-blur-sm hover:bg-background/90"
          >
            <Icon 
              name={tour?.isFavorited ? "Heart" : "Heart"} 
              size={16} 
              className={tour?.isFavorited ? "fill-error text-error" : "text-foreground"}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleDownload}
            className="w-8 h-8 bg-background/80 backdrop-blur-sm hover:bg-background/90"
          >
            <Icon 
              name={tour?.isDownloaded ? "CheckCircle" : "Download"} 
              size={16}
              className={tour?.isDownloaded ? "text-success" : "text-foreground"}
            />
          </Button>
        </div>

        {/* Duration Badge */}
        <div className="absolute bottom-3 left-3">
          <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-background/80 backdrop-blur-sm text-foreground">
            <Icon name="Clock" size={12} className="mr-1" />
            {tour?.duration}
          </span>
        </div>
      </div>
      {/* Tour Content */}
      <div className="p-4">
        {/* Museum Name */}
        <p className="text-xs font-medium text-primary mb-1 uppercase tracking-wide">
          {tour?.museum}
        </p>

        {/* Tour Title */}
        <h3 className="font-heading font-semibold text-lg text-card-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-museum">
          {tour?.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {tour?.description}
        </p>

        {/* Tour Metadata */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            {/* Language */}
            <div className="flex items-center text-xs text-muted-foreground">
              <Icon name="Globe" size={12} className="mr-1" />
              <span>{tour?.languages?.join(', ')}</span>
            </div>

            {/* Difficulty */}
            <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${getDifficultyColor(tour?.difficulty)}`}>
              {tour?.difficulty}
            </span>
          </div>

          {/* Rating */}
          <div className="flex items-center text-xs text-muted-foreground">
            <Icon name="Star" size={12} className="mr-1 fill-warning text-warning" />
            <span>{tour?.rating}</span>
            <span className="ml-1">({tour?.reviewCount})</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="default"
            size="sm"
            onClick={handleStartTour}
            className="flex-1"
            iconName="Play"
            iconPosition="left"
            iconSize={14}
          >
            Start Tour
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleCardClick}
            className="px-3"
          >
            Details
          </Button>
        </div>

        {/* Features */}
        {tour?.features && tour?.features?.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-3">
            {tour?.features?.slice(0, 3)?.map((feature, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-accent/10 text-accent-foreground"
              >
                {feature}
              </span>
            ))}
            {tour?.features?.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-muted text-muted-foreground">
                +{tour?.features?.length - 3} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TourCard;