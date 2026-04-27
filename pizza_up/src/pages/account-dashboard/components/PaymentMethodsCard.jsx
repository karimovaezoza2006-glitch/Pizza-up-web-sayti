import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PaymentMethodsCard = ({ paymentMethods, onAddMethod, onRemoveMethod, onSetDefault }) => {
  const getCardIcon = (type) => {
    const icons = {
      'Visa': 'CreditCard',
      'Mastercard': 'CreditCard',
      'Uzcard': 'Wallet',
      'Humo': 'Wallet',
      'Naqd pul': 'Banknote'
    };
    return icons?.[type] || 'CreditCard';
  };

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-bold text-foreground">To'lov usullari</h3>
        <Button variant="outline" size="sm" iconName="Plus" iconPosition="left" onClick={onAddMethod}>
          Yangi qo'shish
        </Button>
      </div>
      <div className="space-y-3">
        {paymentMethods?.map((method) => (
          <div key={method?.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors duration-300">
            <div className="flex items-center space-x-4">
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${method?.isDefault ? 'bg-primary/10' : 'bg-surface'}`}>
                <Icon name={getCardIcon(method?.type)} size={24} color={method?.isDefault ? 'var(--color-primary)' : 'var(--color-muted-foreground)'} />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold text-foreground">{method?.type}</h4>
                  {method?.isDefault && (
                    <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      Asosiy
                    </span>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{method?.details}</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {!method?.isDefault && (
                <Button variant="ghost" size="xs" onClick={() => onSetDefault(method?.id)}>
                  Asosiy qilish
                </Button>
              )}
              <button onClick={() => onRemoveMethod(method?.id)}>
                <Icon name="Trash2" size={16} color="var(--color-error)" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodsCard;