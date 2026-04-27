import React from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const LocationCard = ({ location }) => {
  const isOpen = location?.isOpen;
  const currentDay = new Date()?.toLocaleDateString('uz-UZ', { weekday: 'long' });
  const todayHours = location?.hours?.find(h => h?.day === currentDay);

  return (
    <div className="bg-card rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-border group">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={location?.image}
          alt={location?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          {location?.isNew && (
            <span className="bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
              Yangi
            </span>
          )}
          <span className={`px-3 py-1 rounded-full text-xs font-semibold shadow-lg ${
            isOpen 
              ? 'bg-success text-success-foreground' 
              : 'bg-error text-error-foreground'
          }`}>
            {isOpen ? 'Ochiq' : 'Yopiq'}
          </span>
        </div>
        {location?.halal && (
          <div className="absolute bottom-4 left-4 bg-background/95 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border">
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={16} color="var(--color-success)" />
              <span className="text-xs font-medium text-success">Halol sertifikatlangan</span>
            </div>
          </div>
        )}
      </div>
      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {location?.name}
          </h3>
          <div className="flex items-start space-x-2 text-muted-foreground">
            <Icon name="MapPin" size={18} className="mt-0.5 flex-shrink-0" color="var(--color-primary)" />
            <p className="text-sm">{location?.address}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Clock" size={16} color="var(--color-primary)" />
            <span className="text-muted-foreground">
              {todayHours ? `${todayHours?.open} - ${todayHours?.close}` : 'Bugun yopiq'}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm">
            <Icon name="Phone" size={16} color="var(--color-primary)" />
            <a href={`tel:${location?.phone}`} className="text-muted-foreground hover:text-primary transition-colors duration-300">
              {location?.phone}
            </a>
          </div>
          {location?.deliveryRadius && (
            <div className="flex items-center space-x-2 text-sm">
              <Icon name="Truck" size={16} color="var(--color-primary)" />
              <span className="text-muted-foreground">
                Yetkazib berish: {location?.deliveryRadius} km radius
              </span>
            </div>
          )}
        </div>

        {location?.specialties && location?.specialties?.length > 0 && (
          <div className="pt-3 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground mb-2">Maxsus taomlar:</p>
            <div className="flex flex-wrap gap-2">
              {location?.specialties?.slice(0, 3)?.map((specialty, index) => (
                <span key={index} className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">
                  {specialty}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center space-x-2 pt-2">
          <Button
            variant="default"
            size="sm"
            fullWidth
            iconName="Navigation"
            iconPosition="left"
            onClick={() => window.open(`https://www.google.com/maps?q=${location?.lat},${location?.lng}`, '_blank')}
          >
            Yo'nalish olish
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Phone"
            onClick={() => window.location.href = `tel:${location?.phone}`}
          />
        </div>
      </div>
    </div>
  );
};

export default LocationCard;