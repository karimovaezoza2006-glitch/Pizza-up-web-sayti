import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FavoritesCard = ({ favorites, onOrder, onRemove }) => {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-bold text-foreground">Sevimli pitsa kombinatsiyalari</h3>
        <Button variant="ghost" size="sm" iconName="Plus" iconPosition="left">
          Yangi qo'shish
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {favorites?.map((item) => (
          <div key={item?.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-all duration-300 group">
            <div className="flex items-start space-x-3 mb-3">
              <Image
                src={item?.image}
                alt={item?.imageAlt}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h4 className="font-semibold text-foreground">{item?.name}</h4>
                  <button
                    onClick={() => onRemove(item?.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <Icon name="X" size={16} color="var(--color-error)" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground mt-1">{item?.customizations}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <div className="flex items-center space-x-1">
                    <Icon name="Star" size={14} color="var(--color-warning)" fill="var(--color-warning)" />
                    <span className="text-xs font-medium text-foreground">{item?.rating}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">•</span>
                  <span className="text-xs text-muted-foreground">{item?.orderCount} marta buyurtma qilingan</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <p className="font-bold text-primary text-lg">{item?.price}</p>
              <Button variant="default" size="sm" iconName="ShoppingCart" onClick={() => onOrder(item?.id)}>
                Buyurtma berish
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoritesCard;