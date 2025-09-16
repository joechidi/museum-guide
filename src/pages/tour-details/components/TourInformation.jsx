import React from 'react';
import Icon from '../../../components/AppIcon';

const TourInformation = ({ tour }) => {
  const infoItems = [
    {
      icon: "MapPin",
      label: "Total Stops",
      value: `${tour?.totalStops} exhibits`,
      color: "text-primary"
    },
    {
      icon: "Route",
      label: "Walking Distance",
      value: tour?.walkingDistance,
      color: "text-accent"
    },
    {
      icon: "Clock",
      label: "Estimated Duration",
      value: tour?.duration,
      color: "text-success"
    },
    {
      icon: "Download",
      label: "Download Size",
      value: tour?.downloadSize,
      color: "text-secondary"
    },
    {
      icon: "Wifi",
      label: "Internet Required",
      value: tour?.requiresInternet ? "Yes" : "No",
      color: tour?.requiresInternet ? "text-warning" : "text-success"
    },
    {
      icon: "CreditCard",
      label: "Museum Admission",
      value: tour?.admissionRequired ? "Required" : "Free",
      color: tour?.admissionRequired ? "text-error" : "text-success"
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <h2 className="text-xl font-heading font-semibold text-card-foreground mb-6">
        Tour Information
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {infoItems?.map((item, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30">
            <div className={`flex-shrink-0 ${item?.color}`}>
              <Icon name={item?.icon} size={20} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-muted-foreground">{item?.label}</p>
              <p className="font-medium text-card-foreground">{item?.value}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Requirements */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-card-foreground mb-3">Requirements</h3>
        <div className="space-y-2">
          {tour?.requirements?.map((requirement, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="AlertCircle" size={16} className="text-warning mt-0.5 flex-shrink-0" />
              <span className="text-sm text-muted-foreground">{requirement}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Best Time to Visit */}
      <div className="mb-6">
        <h3 className="text-lg font-medium text-card-foreground mb-3">Best Time to Visit</h3>
        <div className="p-4 bg-success/10 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="Calendar" size={16} className="text-success mt-0.5" />
            <div>
              <p className="text-sm font-medium text-success mb-1">Recommended Times</p>
              <p className="text-sm text-muted-foreground">{tour?.bestTimeToVisit}</p>
            </div>
          </div>
        </div>
      </div>
      {/* Museum Contact */}
      <div className="border-t border-border pt-4">
        <h3 className="text-lg font-medium text-card-foreground mb-3">Museum Information</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <Icon name="MapPin" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{tour?.museumAddress}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="Phone" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">{tour?.museumPhone}</span>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="Globe" size={16} className="text-muted-foreground" />
            <a 
              href={tour?.museumWebsite} 
              className="text-sm text-primary hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Museum Website
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourInformation;