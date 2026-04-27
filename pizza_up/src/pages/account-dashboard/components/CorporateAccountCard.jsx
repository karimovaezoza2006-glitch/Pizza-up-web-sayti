import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CorporateAccountCard = ({ corporateData, onManageTeam, onViewBudget }) => {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Building2" size={24} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-foreground">Korporativ hisob</h3>
            <p className="text-sm text-muted-foreground">{corporateData?.companyName}</p>
          </div>
        </div>
        <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full">
          {corporateData?.accountType}
        </span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-surface rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={18} color="var(--color-secondary)" />
            <span className="text-sm font-medium text-foreground">Jamoa a'zolari</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{corporateData?.teamMembers}</p>
        </div>

        <div className="p-4 bg-surface rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="ShoppingCart" size={18} color="var(--color-secondary)" />
            <span className="text-sm font-medium text-foreground">Oylik buyurtmalar</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{corporateData?.monthlyOrders}</p>
        </div>

        <div className="p-4 bg-surface rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Wallet" size={18} color="var(--color-secondary)" />
            <span className="text-sm font-medium text-foreground">Qolgan byudjet</span>
          </div>
          <p className="text-2xl font-bold text-foreground">{corporateData?.remainingBudget}</p>
        </div>
      </div>
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Calendar" size={18} color="var(--color-muted-foreground)" />
            <span className="text-sm text-foreground">Keyingi to'lov sanasi</span>
          </div>
          <span className="text-sm font-medium text-foreground">{corporateData?.nextBillingDate}</span>
        </div>

        <div className="flex items-center justify-between p-3 bg-surface rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Percent" size={18} color="var(--color-muted-foreground)" />
            <span className="text-sm text-foreground">Korporativ chegirma</span>
          </div>
          <span className="text-sm font-medium text-success">{corporateData?.corporateDiscount}%</span>
        </div>
      </div>
      <div className="flex items-center space-x-3">
        <Button variant="default" fullWidth iconName="Users" iconPosition="left" onClick={onManageTeam}>
          Jamoani boshqarish
        </Button>
        <Button variant="outline" fullWidth iconName="BarChart3" iconPosition="left" onClick={onViewBudget}>
          Byudjet hisoboti
        </Button>
      </div>
    </div>
  );
};

export default CorporateAccountCard;