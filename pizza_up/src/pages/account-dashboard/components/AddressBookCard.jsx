import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AddressBookCard = ({ addresses, onAddAddress, onEditAddress, onRemoveAddress, onSetDefault }) => {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-display text-xl font-bold text-foreground">Manzillar ro'yxati</h3>
        <Button variant="outline" size="sm" iconName="Plus" iconPosition="left" onClick={onAddAddress}>
          Yangi manzil
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses?.map((address) => (
          <div key={address?.id} className="border border-border rounded-lg p-4 hover:border-primary/50 transition-colors duration-300">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${address?.isDefault ? 'bg-primary/10' : 'bg-surface'}`}>
                  <Icon name={address?.type === 'Uy' ? 'Home' : 'Building2'} size={20} color={address?.isDefault ? 'var(--color-primary)' : 'var(--color-muted-foreground)'} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-semibold text-foreground">{address?.label}</h4>
                    {address?.isDefault && (
                      <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs font-medium rounded-full">
                        Asosiy
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{address?.fullAddress}</p>
                  {address?.instructions && (
                    <p className="text-xs text-muted-foreground mt-1 italic">{address?.instructions}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-3 border-t border-border">
              {!address?.isDefault && (
                <Button variant="ghost" size="xs" onClick={() => onSetDefault(address?.id)}>
                  Asosiy qilish
                </Button>
              )}
              <Button variant="outline" size="xs" iconName="Edit" onClick={() => onEditAddress(address?.id)}>
                Tahrirlash
              </Button>
              <button onClick={() => onRemoveAddress(address?.id)}>
                <Icon name="Trash2" size={16} color="var(--color-error)" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AddressBookCard;