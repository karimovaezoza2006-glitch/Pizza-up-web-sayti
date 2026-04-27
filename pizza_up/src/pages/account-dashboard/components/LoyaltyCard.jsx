import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LoyaltyCard = ({ loyalty, onRedeem }) => {
  const progressPercentage = (loyalty?.currentPoints / loyalty?.nextTierPoints) * 100;

  return (
    <div className="bg-gradient-to-br from-primary to-secondary rounded-xl shadow-lg p-6 text-primary-foreground">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="font-display text-2xl font-bold mb-1">Sodiqlik dasturi</h3>
          <p className="text-primary-foreground/80 text-sm">{loyalty?.tier} a'zo</p>
        </div>
        <div className="w-12 h-12 bg-primary-foreground/20 rounded-full flex items-center justify-center">
          <Icon name="Award" size={24} color="white" />
        </div>
      </div>
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">Joriy ballar</span>
          <span className="text-2xl font-bold">{loyalty?.currentPoints}</span>
        </div>
        <div className="w-full bg-primary-foreground/20 rounded-full h-3 overflow-hidden">
          <div
            className="bg-primary-foreground h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <p className="text-xs text-primary-foreground/80 mt-2">
          {loyalty?.tier} darajasigacha yana {loyalty?.nextTierPoints - loyalty?.currentPoints} ball
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-primary-foreground/10 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Gift" size={16} color="white" />
            <span className="text-xs font-medium">Mukofotlar</span>
          </div>
          <p className="text-xl font-bold">{loyalty?.availableRewards}</p>
        </div>
        <div className="bg-primary-foreground/10 rounded-lg p-3">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Percent" size={16} color="white" />
            <span className="text-xs font-medium">Chegirmalar</span>
          </div>
          <p className="text-xl font-bold">{loyalty?.activeDiscounts}</p>
        </div>
      </div>
      <Button variant="secondary" fullWidth iconName="Gift" iconPosition="left" onClick={onRedeem}>
        Mukofotlarni ko'rish
      </Button>
    </div>
  );
};

export default LoyaltyCard;