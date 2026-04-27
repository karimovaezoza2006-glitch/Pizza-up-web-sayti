import React from 'react';
import Icon from '../../../components/AppIcon';

const OrderStatusTimeline = ({ currentStatus, orderStages }) => {
  const getStatusIndex = (status) => {
    return orderStages?.findIndex(stage => stage?.id === status);
  };

  const currentIndex = getStatusIndex(currentStatus);

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <h3 className="font-display text-xl font-semibold text-foreground mb-6">Buyurtma holati</h3>
      <div className="relative">
        {orderStages?.map((stage, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          const isLast = index === orderStages?.length - 1;

          return (
            <div key={stage?.id} className="relative">
              <div className="flex items-start space-x-4 pb-8">
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isCompleted
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'bg-muted text-muted-foreground'
                    } ${isCurrent ? 'ring-4 ring-primary/20 scale-110' : ''}`}
                  >
                    <Icon name={stage?.icon} size={20} />
                  </div>
                  {!isLast && (
                    <div
                      className={`absolute left-1/2 top-12 w-0.5 h-16 -translate-x-1/2 transition-all duration-300 ${
                        isCompleted ? 'bg-primary' : 'bg-border'
                      }`}
                    />
                  )}
                </div>
                <div className="flex-1 pt-2">
                  <h4
                    className={`font-semibold mb-1 transition-colors duration-300 ${
                      isCompleted ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    {stage?.title}
                  </h4>
                  <p className="text-sm text-muted-foreground mb-2">{stage?.description}</p>
                  {stage?.timestamp && (
                    <p className="text-xs text-muted-foreground flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{stage?.timestamp}</span>
                    </p>
                  )}
                  {isCurrent && stage?.estimatedTime && (
                    <div className="mt-2 inline-flex items-center space-x-2 px-3 py-1 bg-primary/10 rounded-lg">
                      <Icon name="Timer" size={14} color="var(--color-primary)" />
                      <span className="text-xs font-medium text-primary">
                        Taxminiy: {stage?.estimatedTime}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderStatusTimeline;