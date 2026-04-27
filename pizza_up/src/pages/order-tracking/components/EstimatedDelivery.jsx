import React from 'react';
import Icon from '../../../components/AppIcon';

const EstimatedDelivery = ({ estimatedTime, orderTime, trafficStatus }) => {
  const getTrafficColor = (status) => {
    switch (status) {
      case 'low':
        return 'text-success';
      case 'medium':
        return 'text-warning';
      case 'high':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getTrafficText = (status) => {
    switch (status) {
      case 'low':
        return 'Yo\'lda tiqilinch yo\'q';
      case 'medium':
        return 'O\'rtacha tiqilinch';
      case 'high':
        return 'Kuchli tiqilinch';
      default:
        return 'Ma\'lumot yo\'q';
    }
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl p-6 border border-primary/20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-semibold text-foreground">Taxminiy yetkazib berish vaqti</h3>
        <Icon name="Clock" size={24} color="var(--color-primary)" />
      </div>
      
      <div className="text-center py-6">
        <div className="text-5xl font-bold text-primary mb-2">{estimatedTime}</div>
        <p className="text-sm text-muted-foreground">daqiqada yetib keladi</p>
      </div>

      <div className="space-y-3 mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Buyurtma vaqti</span>
          <span className="font-medium text-foreground">{orderTime}</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Yo\'l holati</span>
          <span className={`font-medium ${getTrafficColor(trafficStatus)}`}>
            {getTrafficText(trafficStatus)}
          </span>
        </div>
      </div>

      <div className="mt-6 p-4 bg-background/50 rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={18} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground">
            Yetkazib berish vaqti yo'l harakati va tayyorlash jarayoniga qarab o'zgarishi mumkin
          </p>
        </div>
      </div>
    </div>
  );
};

export default EstimatedDelivery;