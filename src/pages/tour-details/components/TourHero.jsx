import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TourHero = ({ tour, onStartTour, onDownload, onFavorite, isFavorited }) => {
  return (
    <div className="relative">
      {/* Hero Image */}
      <div className="relative h-64 md:h-80 lg:h-96 overflow-hidden rounded-lg">
        <Image
          src={tour?.heroImage}
          alt={tour?.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Floating Info Badge */}
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2">
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Clock" size={16} className="text-primary" />
            <span className="font-medium">{tour?.duration}</span>
          </div>
        </div>

        {/* Difficulty Badge */}
        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg px-3 py-2">
          <div className="flex items-center space-x-1">
            {[...Array(3)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={14}
                className={i < tour?.difficulty ? "text-warning fill-current" : "text-muted-foreground"}
              />
            ))}
            <span className="text-xs font-medium ml-1">
              {tour?.difficulty === 1 ? 'Easy' : tour?.difficulty === 2 ? 'Medium' : 'Hard'}
            </span>
          </div>
        </div>
      </div>
      {/* Tour Title and Basic Info */}
      <div className="mt-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className="text-2xl md:text-3xl font-heading font-semibold text-foreground mb-2">
              {tour?.title}
            </h1>
            <p className="text-muted-foreground mb-3">{tour?.museum}</p>
            
            {/* Quick Stats */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="MapPin" size={16} />
                <span>{tour?.totalStops} stops</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Route" size={16} />
                <span>{tour?.walkingDistance}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Users" size={16} />
                <span>{tour?.totalListeners} listeners</span>
              </div>
            </div>
          </div>

          {/* Rating */}
          <div className="flex items-center space-x-2 ml-4">
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={16} className="text-warning fill-current" />
              <span className="font-medium">{tour?.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({tour?.reviewCount})</span>
          </div>
        </div>

        {/* Language Options */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <span className="text-sm font-medium text-foreground">Available in:</span>
          {tour?.languages?.map((lang) => (
            <span
              key={lang?.code}
              className="inline-flex items-center px-2 py-1 rounded-md bg-muted text-xs font-medium"
            >
              {lang?.name}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="default"
            size="lg"
            onClick={onStartTour}
            iconName="Play"
            iconPosition="left"
            className="flex-1 sm:flex-none"
          >
            Start Tour
          </Button>
          
          <Button
            variant="outline"
            size="lg"
            onClick={onDownload}
            iconName="Download"
            iconPosition="left"
          >
            Download Offline
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            onClick={onFavorite}
            iconName={isFavorited ? "Heart" : "Heart"}
            className={isFavorited ? "text-error" : ""}
          >
            {isFavorited ? "Favorited" : "Add to Favorites"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TourHero;