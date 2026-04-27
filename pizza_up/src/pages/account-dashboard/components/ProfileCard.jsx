import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProfileCard = ({ user, onEdit }) => {
  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <Image
              src={user?.avatar}
              alt={user?.avatarAlt}
              className="w-20 h-20 rounded-full object-cover border-4 border-primary/20"
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success rounded-full border-2 border-card flex items-center justify-center">
              <Icon name="Check" size={14} color="white" />
            </div>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-foreground">{user?.name}</h2>
            <p className="text-muted-foreground text-sm">{user?.email}</p>
            <div className="flex items-center space-x-2 mt-2">
              <div className="px-3 py-1 bg-primary/10 rounded-full">
                <span className="text-xs font-medium text-primary">{user?.membershipTier}</span>
              </div>
              <div className="flex items-center space-x-1 text-warning">
                <Icon name="Star" size={14} fill="currentColor" />
                <span className="text-xs font-medium">{user?.loyaltyPoints} ball</span>
              </div>
            </div>
          </div>
        </div>
        <Button variant="outline" size="sm" iconName="Edit" iconPosition="left" onClick={onEdit}>
          Tahrirlash
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Phone" size={18} color="var(--color-primary)" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Telefon</p>
            <p className="text-sm font-medium text-foreground">{user?.phone}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="MapPin" size={18} color="var(--color-primary)" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Asosiy manzil</p>
            <p className="text-sm font-medium text-foreground">{user?.defaultAddress}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 p-3 bg-surface rounded-lg">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Calendar" size={18} color="var(--color-primary)" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">A'zo bo'lgan sana</p>
            <p className="text-sm font-medium text-foreground">{user?.memberSince}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;