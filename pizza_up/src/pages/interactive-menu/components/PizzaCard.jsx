import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PizzaCard = ({ pizza, onCustomize, onQuickAdd }) => {
  const getSpiceIcon = (level) => {
    const icons = {
      none: 'Circle',
      mild: 'Flame',
      medium: 'Flame',
      hot: 'Flame'
    };
    return icons?.[level] || 'Circle';
  };

  const getSpiceColor = (level) => {
    const colors = {
      none: 'var(--color-muted-foreground)',
      mild: 'var(--color-warning)',
      medium: 'var(--color-warning)',
      hot: 'var(--color-error)'
    };
    return colors?.[level] || 'var(--color-muted-foreground)';
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 group">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={pizza?.image}
          alt={pizza?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {pizza?.isNew && (
            <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold rounded-full shadow-lg flex items-center space-x-1">
              <Icon name="Sparkles" size={12} />
              <span>Yangi</span>
            </span>
          )}
          {pizza?.isHalal && (
            <span className="px-3 py-1 bg-success text-success-foreground text-xs font-semibold rounded-full shadow-lg flex items-center space-x-1">
              <Icon name="CheckCircle" size={12} />
              <span>Halal</span>
            </span>
          )}
          {pizza?.isVegetarian && (
            <span className="px-3 py-1 bg-green-600 text-white text-xs font-semibold rounded-full shadow-lg flex items-center space-x-1">
              <Icon name="Leaf" size={12} />
              <span>Vegetarian</span>
            </span>
          )}
        </div>
        {pizza?.discount && (
          <div className="absolute top-3 left-3 px-3 py-1 bg-error text-error-foreground text-xs font-bold rounded-full shadow-lg">
            -{pizza?.discount}%
          </div>
        )}
      </div>
      <div className="p-5 space-y-4">
        <div>
          <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
            {pizza?.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
            {pizza?.description}
          </p>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>{pizza?.prepTime} daqiqa</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name={getSpiceIcon(pizza?.spiceLevel)} size={14} color={getSpiceColor(pizza?.spiceLevel)} />
            <span>{pizza?.spiceLevelLabel}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {pizza?.ingredients?.slice(0, 4)?.map((ingredient, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-surface text-foreground text-xs rounded-md border border-border"
            >
              {ingredient}
            </span>
          ))}
          {pizza?.ingredients?.length > 4 && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-md font-medium">
              +{pizza?.ingredients?.length - 4}
            </span>
          )}
        </div>

        <div className="pt-3 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="flex items-baseline space-x-2">
                {pizza?.discount ? (
                  <>
                    <span className="text-2xl font-bold text-primary">
                      {pizza?.discountedPrice?.toLocaleString('uz-UZ')} so'm
                    </span>
                    <span className="text-sm text-muted-foreground line-through">
                      {pizza?.price?.toLocaleString('uz-UZ')} so'm
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-bold text-primary">
                    {pizza?.price?.toLocaleString('uz-UZ')} so'm
                  </span>
                )}
              </div>
              <span className="text-xs text-muted-foreground">{pizza?.size}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              size="sm"
              iconName="Settings"
              iconPosition="left"
              onClick={() => onCustomize(pizza)}
            >
              Sozlash
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="ShoppingCart"
              iconPosition="left"
              onClick={() => onQuickAdd(pizza)}
            >
              Qo'shish
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PizzaCard;