import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsSection = ({ locations }) => {
  const openLocations = locations?.filter(loc => loc?.isOpen)?.length;
  const totalDeliveryRadius = locations?.reduce((sum, loc) => sum + (loc?.deliveryRadius || 0), 0);
  const halalCertified = locations?.filter(loc => loc?.halal)?.length;

  const stats = [
    {
      icon: 'Store',
      value: locations?.length,
      label: 'Jami filiallar',
      color: 'var(--color-primary)'
    },
    {
      icon: 'Clock',
      value: openLocations,
      label: 'Hozir ochiq',
      color: 'var(--color-success)'
    },
    {
      icon: 'Truck',
      value: `${Math.round(totalDeliveryRadius / locations?.length)} km`,
      label: 'O\'rtacha yetkazib berish',
      color: 'var(--color-accent)'
    },
    {
      icon: 'CheckCircle',
      value: halalCertified,
      label: 'Halol sertifikatlangan',
      color: 'var(--color-success)'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats?.map((stat, index) => (
        <div key={index} className="bg-card rounded-xl shadow-md border border-border p-6 hover:shadow-lg transition-shadow duration-300">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Icon name={stat?.icon} size={24} color={stat?.color} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat?.value}</p>
              <p className="text-sm text-muted-foreground">{stat?.label}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsSection;