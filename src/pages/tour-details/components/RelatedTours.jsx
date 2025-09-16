import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RelatedTours = ({ tours, onTourSelect }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-card-foreground">
          Related Tours
        </h2>
        <Button variant="link" size="sm">
          View All Tours
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {tours?.map((tour) => (
          <div 
            key={tour?.id} 
            className="group cursor-pointer rounded-lg border border-border hover:border-primary/50 transition-all duration-200 overflow-hidden"
            onClick={() => onTourSelect(tour?.id)}
          >
            {/* Tour Image */}
            <div className="relative h-32 overflow-hidden">
              <Image
                src={tour?.image}
                alt={tour?.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              
              {/* Duration Badge */}
              <div className="absolute bottom-2 left-2 bg-background/90 backdrop-blur-sm rounded px-2 py-1">
                <div className="flex items-center space-x-1 text-xs">
                  <Icon name="Clock" size={12} />
                  <span>{tour?.duration}</span>
                </div>
              </div>

              {/* Rating Badge */}
              <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm rounded px-2 py-1">
                <div className="flex items-center space-x-1 text-xs">
                  <Icon name="Star" size={12} className="text-warning fill-current" />
                  <span>{tour?.rating}</span>
                </div>
              </div>
            </div>

            {/* Tour Info */}
            <div className="p-4">
              <h3 className="font-medium text-card-foreground mb-1 line-clamp-1 group-hover:text-primary transition-colors">
                {tour?.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-2 line-clamp-1">
                {tour?.museum}
              </p>
              
              {/* Quick Stats */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={12} />
                    <span>{tour?.stops} stops</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Users" size={12} />
                    <span>{tour?.listeners}</span>
                  </div>
                </div>
                
                {/* Difficulty */}
                <div className="flex items-center space-x-1">
                  {[...Array(3)]?.map((_, i) => (
                    <Icon
                      key={i}
                      name="Star"
                      size={10}
                      className={i < tour?.difficulty ? "text-warning fill-current" : "text-muted-foreground"}
                    />
                  ))}
                </div>
              </div>

              {/* Languages */}
              <div className="flex flex-wrap gap-1 mt-2">
                {tour?.languages?.slice(0, 2)?.map((lang) => (
                  <span
                    key={lang}
                    className="inline-block px-2 py-1 bg-muted text-xs rounded-md"
                  >
                    {lang}
                  </span>
                ))}
                {tour?.languages?.length > 2 && (
                  <span className="text-xs text-muted-foreground px-2 py-1">
                    +{tour?.languages?.length - 2}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Recommendation Note */}
      <div className="mt-6 p-4 bg-accent/10 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={16} className="text-accent mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-accent mb-1">Personalized Recommendations</p>
            <p className="text-sm text-muted-foreground">
              These tours are suggested based on your interests and viewing history. 
              Create an account to get more personalized recommendations.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedTours;