import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DriverInfo = ({ driver }) => {
  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <h3 className="font-display text-xl font-semibold text-foreground mb-4">Haydovchi ma'lumotlari</h3>
      <div className="flex items-start space-x-4">
        <div className="relative flex-shrink-0">
          <Image
            src={driver?.photo}
            alt={driver?.photoAlt}
            className="w-20 h-20 rounded-full object-cover border-2 border-primary/20"
          />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-card flex items-center justify-center">
            <Icon name="Check" size={12} color="white" />
          </div>
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-foreground text-lg">{driver?.name}</h4>
          <div className="flex items-center space-x-1 mt-1 mb-3">
            <Icon name="Star" size={14} color="var(--color-warning)" fill="var(--color-warning)" />
            <span className="text-sm font-medium text-foreground">{driver?.rating}</span>
            <span className="text-xs text-muted-foreground">({driver?.deliveries} yetkazib berish)</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Car" size={16} color="var(--color-primary)" />
              <span>{driver?.vehicle}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Icon name="Hash" size={16} color="var(--color-primary)" />
              <span>{driver?.plateNumber}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4 pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          iconName="Phone"
          iconPosition="left"
          onClick={() => window.location.href = `tel:${driver?.phone}`}
        >
          Haydovchiga qo'ng'iroq qilish
        </Button>
      </div>
    </div>
  );
};

export default DriverInfo;