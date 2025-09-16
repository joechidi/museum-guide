import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedTours = ({ tours, onStartTour, onViewDetails }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % tours?.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + tours?.length) % tours?.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  if (!tours || tours?.length === 0) return null;

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-soft">
      {/* Header */}
      <div className="p-6 pb-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-heading font-semibold text-xl text-card-foreground">
              Featured Tours
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Curated experiences based on your interests
            </p>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={prevSlide}
              disabled={tours?.length <= 1}
              className="w-8 h-8"
            >
              <Icon name="ChevronLeft" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={nextSlide}
              disabled={tours?.length <= 1}
              className="w-8 h-8"
            >
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Carousel */}
      <div className="relative overflow-hidden">
        <div 
          className="flex transition-transform duration-500 ease-museum"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {tours?.map((tour, index) => (
            <div key={tour?.id} className="w-full flex-shrink-0">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                {/* Image Section */}
                <div className="relative aspect-video lg:aspect-square overflow-hidden bg-muted">
                  <Image
                    src={tour?.image}
                    alt={tour?.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary text-primary-foreground">
                      <Icon name="Star" size={12} className="mr-1 fill-current" />
                      Featured
                    </span>
                  </div>

                  {/* Duration */}
                  <div className="absolute bottom-4 right-4">
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-background/80 backdrop-blur-sm text-foreground">
                      <Icon name="Clock" size={12} className="mr-1" />
                      {tour?.duration}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 lg:p-8 flex flex-col justify-center">
                  {/* Museum */}
                  <p className="text-sm font-medium text-primary mb-2 uppercase tracking-wide">
                    {tour?.museum}
                  </p>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-2xl lg:text-3xl text-card-foreground mb-3 leading-tight">
                    {tour?.title}
                  </h3>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {tour?.description}
                  </p>

                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {tour?.highlights?.slice(0, 3)?.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-accent/10 text-accent-foreground"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center space-x-4 mb-6 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Icon name="Globe" size={14} className="mr-1" />
                      <span>{tour?.languages?.join(', ') || 'English'}</span>
                    </div>
                    <div className="flex items-center">
                      <Icon name="Star" size={14} className="mr-1 fill-warning text-warning" />
                      <span>{tour?.rating}</span>
                      <span className="ml-1">({tour?.reviewCount})</span>
                    </div>
                    <div className="flex items-center">
                      <Icon name="Users" size={14} className="mr-1" />
                      <span>{tour?.totalTours || '1.2k'} tours taken</span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex space-x-3">
                    <Button
                      variant="default"
                      onClick={() => onStartTour(tour?.id)}
                      iconName="Play"
                      iconPosition="left"
                      className="flex-1 lg:flex-none"
                    >
                      Start Tour
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => onViewDetails(tour?.id)}
                      className="flex-1 lg:flex-none"
                    >
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Indicators */}
      {tours?.length > 1 && (
        <div className="flex justify-center space-x-2 p-4 bg-muted/30">
          {tours?.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-museum ${
                index === currentSlide 
                  ? 'bg-primary w-6' :'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FeaturedTours;