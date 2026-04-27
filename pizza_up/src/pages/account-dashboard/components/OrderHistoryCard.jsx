import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OrderHistoryCard = ({ orders, onReorder, onViewDetails }) => {
  const getStatusColor = (status) => {
    const colors = {
      'Yetkazildi': 'text-success bg-success/10',
      'Bekor qilindi': 'text-error bg-error/10',
      'Jarayonda': 'text-warning bg-warning/10'
    };
    return colors?.[status] || 'text-muted-foreground bg-muted';
  };

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-bold text-foreground">Buyurtmalar tarixi</h3>
        <Button variant="ghost" size="sm" iconName="Filter" iconPosition="left">
          Filter
        </Button>
      </div>
      <div className="space-y-4">
        {orders?.map((order) => (
          <div key={order?.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors duration-300">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <Image
                  src={order?.image}
                  alt={order?.imageAlt}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{order?.name}</h4>
                  <p className="text-sm text-muted-foreground">{order?.items}</p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Icon name="Calendar" size={14} color="var(--color-muted-foreground)" />
                    <span className="text-xs text-muted-foreground">{order?.date}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{order?.total}</p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${getStatusColor(order?.status)}`}>
                  {order?.status}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" />
                <span className="text-xs text-muted-foreground">{order?.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="xs" iconName="Eye" onClick={() => onViewDetails(order?.id)}>
                  Batafsil
                </Button>
                {order?.status === 'Yetkazildi' && (
                  <Button variant="default" size="xs" iconName="RefreshCw" onClick={() => onReorder(order?.id)}>
                    Qayta buyurtma
                  </Button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderHistoryCard;