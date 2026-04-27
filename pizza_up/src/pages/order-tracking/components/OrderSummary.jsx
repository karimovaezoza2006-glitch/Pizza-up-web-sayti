import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const OrderSummary = ({ order }) => {
  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-semibold text-foreground">Buyurtma tafsilotlari</h3>
        <span className="text-sm font-medium text-primary">#{order?.orderNumber}</span>
      </div>
      <div className="space-y-4">
        {order?.items?.map((item) => (
          <div key={item?.id} className="flex items-start space-x-4 pb-4 border-b border-border last:border-0 last:pb-0">
            <Image
              src={item?.image}
              alt={item?.imageAlt}
              className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h4 className="font-semibold text-foreground mb-1">{item?.name}</h4>
              <p className="text-sm text-muted-foreground mb-2">{item?.size}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Miqdor: {item?.quantity}</span>
                <span className="font-semibold text-foreground">{item?.price?.toLocaleString('uz-UZ')} so'm</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Oraliq jami</span>
          <span className="text-foreground">{order?.subtotal?.toLocaleString('uz-UZ')} so'm</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Yetkazib berish</span>
          <span className="text-foreground">{order?.deliveryFee?.toLocaleString('uz-UZ')} so'm</span>
        </div>
        {order?.discount > 0 && (
          <div className="flex items-center justify-between text-sm">
            <span className="text-success">Chegirma</span>
            <span className="text-success">-{order?.discount?.toLocaleString('uz-UZ')} so'm</span>
          </div>
        )}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <span className="font-semibold text-foreground">Jami</span>
          <span className="font-bold text-lg text-primary">{order?.total?.toLocaleString('uz-UZ')} so'm</span>
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-start space-x-3">
          <Icon name="MapPin" size={18} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">Yetkazib berish manzili</p>
            <p className="text-sm font-medium text-foreground">{order?.deliveryAddress}</p>
          </div>
        </div>
        {order?.specialInstructions && (
          <div className="flex items-start space-x-3 mt-4">
            <Icon name="MessageSquare" size={18} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-xs text-muted-foreground mb-1">Maxsus ko'rsatmalar</p>
              <p className="text-sm text-foreground">{order?.specialInstructions}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderSummary;