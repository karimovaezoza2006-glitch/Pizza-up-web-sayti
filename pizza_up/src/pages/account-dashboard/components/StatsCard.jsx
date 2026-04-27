import React from 'react';
import Icon from '../../../components/AppIcon';

const StatsCard = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats?.map((stat) => (
        <div key={stat?.id} className="bg-card rounded-xl shadow-sm border border-border p-6 hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat?.bgColor}`}>
              <Icon name={stat?.icon} size={24} color={stat?.iconColor} />
            </div>
            {stat?.trend && (
              <div className={`flex items-center space-x-1 ${stat?.trend > 0 ? 'text-success' : 'text-error'}`}>
                <Icon name={stat?.trend > 0 ? 'TrendingUp' : 'TrendingDown'} size={16} />
                <span className="text-xs font-medium">{Math.abs(stat?.trend)}%</span>
              </div>
            )}
          </div>
          <h3 className="text-3xl font-bold text-foreground mb-1">{stat?.value}</h3>
          <p className="text-sm text-muted-foreground">{stat?.label}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsCard;