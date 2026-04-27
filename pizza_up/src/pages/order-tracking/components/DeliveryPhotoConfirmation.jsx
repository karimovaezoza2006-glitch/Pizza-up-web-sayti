import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const DeliveryPhotoConfirmation = ({ photo, timestamp, location }) => {
  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-semibold text-foreground">Yetkazib berish tasdiqlanishi</h3>
        <div className="flex items-center space-x-2 px-3 py-1 bg-success/10 rounded-lg">
          <Icon name="CheckCircle" size={16} color="var(--color-success)" />
          <span className="text-sm font-medium text-success">Yetkazildi</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="relative rounded-lg overflow-hidden">
          <Image
            src={photo}
            alt="Yetkazib berish tasdiqlovchi fotosurat - buyurtma eshik oldida joylashgan, paket yaxshi holatda"
            className="w-full h-64 object-cover"
          />
          <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-lg">
            <div className="flex items-center space-x-2">
              <Icon name="Camera" size={14} color="var(--color-primary)" />
              <span className="text-xs font-medium text-foreground">Tasdiqlangan</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 p-4 bg-surface rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon name="Clock" size={18} color="var(--color-primary)" />
            <div>
              <p className="text-xs text-muted-foreground">Yetkazib berish vaqti</p>
              <p className="text-sm font-medium text-foreground">{timestamp}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Icon name="MapPin" size={18} color="var(--color-primary)" />
            <div>
              <p className="text-xs text-muted-foreground">Joylashuv</p>
              <p className="text-sm font-medium text-foreground">{location}</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-success/10 rounded-lg border border-success/20">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={18} color="var(--color-success)" className="mt-0.5" />
            <div>
              <p className="text-sm font-medium text-success mb-1">Xavfsiz yetkazib berish</p>
              <p className="text-xs text-muted-foreground">
                Buyurtmangiz muvaffaqiyatli yetkazib berildi va fotosurat bilan tasdiqlandi
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeliveryPhotoConfirmation;