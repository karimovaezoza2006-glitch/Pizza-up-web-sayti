import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FamilyPackageCard = ({ package: pkg, onSelect }) => {
  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={pkg?.image}
          alt={pkg?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 px-3 py-1 bg-accent text-accent-foreground text-xs font-bold rounded-full shadow-lg">
          {pkg?.savings}% tejash
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-display text-xl font-bold text-white">{pkg?.name}</h3>
        </div>
      </div>
      <div className="p-5 space-y-4">
        <p className="text-sm text-muted-foreground">{pkg?.description}</p>

        <div className="space-y-2">
          <h4 className="font-semibold text-foreground text-sm flex items-center space-x-2">
            <Icon name="Package" size={16} color="var(--color-primary)" />
            <span>Paket tarkibi:</span>
          </h4>
          <ul className="space-y-1">
            {pkg?.items?.map((item, index) => (
              <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                <Icon name="Check" size={16} className="mt-0.5 flex-shrink-0 text-success" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
          <div className="flex items-center space-x-1">
            <Icon name="Users" size={14} />
            <span>{pkg?.servings} kishilik</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>{pkg?.prepTime} daqiqa</span>
          </div>
        </div>

        <div className="pt-3 border-t border-border">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold text-primary">
                  {pkg?.discountedPrice?.toLocaleString('uz-UZ')} so'm
                </span>
              </div>
              <span className="text-sm text-muted-foreground line-through">
                {pkg?.originalPrice?.toLocaleString('uz-UZ')} so'm
              </span>
            </div>
          </div>

          <Button
            variant="default"
            fullWidth
            iconName="ShoppingCart"
            iconPosition="left"
            onClick={() => onSelect(pkg)}
          >
            Paketni tanlash
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FamilyPackageCard;