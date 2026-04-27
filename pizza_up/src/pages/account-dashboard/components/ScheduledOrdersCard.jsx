import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScheduledOrdersCard = ({ scheduledOrders, onEdit, onCancel }) => {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-bold text-foreground">Rejalashtirilgan buyurtmalar</h3>
        <Button variant="outline" size="sm" iconName="Plus" iconPosition="left">
          Yangi rejalashtirish
        </Button>
      </div>
      <div className="space-y-4">
        {scheduledOrders?.map((order) => (
          <div key={order?.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors duration-300">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Calendar" size={24} color="var(--color-primary)" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">{order?.name}</h4>
                  <p className="text-sm text-muted-foreground">{order?.items}</p>
                  <div className="flex items-center space-x-4 mt-2">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={14} color="var(--color-muted-foreground)" />
                      <span className="text-xs text-muted-foreground">{order?.schedule}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Repeat" size={14} color="var(--color-muted-foreground)" />
                      <span className="text-xs text-muted-foreground">{order?.frequency}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-foreground">{order?.price}</p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-1 ${order?.active ? 'text-success bg-success/10' : 'text-muted-foreground bg-muted'}`}>
                  {order?.active ? 'Faol' : 'To\'xtatilgan'}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-border">
              <div className="flex items-center space-x-2">
                <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" />
                <span className="text-xs text-muted-foreground">{order?.address}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="xs" iconName="Edit" onClick={() => onEdit(order?.id)}>
                  Tahrirlash
                </Button>
                <Button variant="ghost" size="xs" iconName="X" onClick={() => onCancel(order?.id)}>
                  Bekor qilish
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScheduledOrdersCard;