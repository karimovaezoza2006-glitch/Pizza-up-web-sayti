import React from 'react';
import Icon from '../../../components/AppIcon';

const DeliveryMap = ({ driverLocation, deliveryAddress }) => {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border overflow-hidden">
      <div className="p-4 bg-surface border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-foreground">Jonli xarita</h3>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="MapPin" size={16} color="var(--color-primary)" />
            <span>Yetkazib beruvchi yo'lda</span>
          </div>
        </div>
      </div>
      <div className="relative h-96 bg-muted">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Yetkazib berish xaritasi"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${driverLocation?.lat},${driverLocation?.lng}&z=14&output=embed`}
          className="w-full h-full"
        />
        <div className="absolute bottom-4 left-4 right-4 bg-background/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-border">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name="Home" size={20} color="var(--color-primary)" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-1">Yetkazib berish manzili</p>
              <p className="text-sm font-medium text-foreground truncate">{deliveryAddress}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryMap;