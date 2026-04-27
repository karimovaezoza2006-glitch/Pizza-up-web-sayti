import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const OrderModification = ({ canModify, modificationDeadline }) => {
  const [showModificationForm, setShowModificationForm] = useState(false);

  if (!canModify) {
    return (
      <div className="bg-muted/50 rounded-xl p-6 border border-border">
        <div className="flex items-start space-x-3">
          <Icon name="Lock" size={20} color="var(--color-muted-foreground)" className="mt-0.5" />
          <div>
            <h4 className="font-semibold text-foreground mb-1">Buyurtmani o'zgartirish mumkin emas</h4>
            <p className="text-sm text-muted-foreground">
              Buyurtmangiz tayyorlanish bosqichida. O'zgartirishlar uchun qo'llab-quvvatlash xizmatiga murojaat qiling.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl font-semibold text-foreground">Buyurtmani o'zgartirish</h3>
        <div className="flex items-center space-x-2 text-sm text-warning">
          <Icon name="Clock" size={16} />
          <span>{modificationDeadline} gacha</span>
        </div>
      </div>

      {!showModificationForm ? (
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground mb-4">
            Buyurtmangizni hali ham o'zgartirishingiz mumkin. Quyidagi variantlardan birini tanlang:
          </p>
          <Button
            variant="outline"
            fullWidth
            iconName="Plus"
            iconPosition="left"
            onClick={() => setShowModificationForm(true)}
          >
            Mahsulot qo'shish
          </Button>
          <Button
            variant="outline"
            fullWidth
            iconName="Minus"
            iconPosition="left"
            onClick={() => setShowModificationForm(true)}
          >
            Mahsulot olib tashlash
          </Button>
          <Button
            variant="outline"
            fullWidth
            iconName="Edit"
            iconPosition="left"
            onClick={() => setShowModificationForm(true)}
          >
            Maxsus ko'rsatmalarni o'zgartirish
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-4 bg-warning/10 rounded-lg border border-warning/20">
            <div className="flex items-start space-x-3">
              <Icon name="AlertTriangle" size={18} color="var(--color-warning)" className="mt-0.5" />
              <p className="text-sm text-warning">
                O'zgartirishlar buyurtma narxini va yetkazib berish vaqtini o'zgartirishi mumkin
              </p>
            </div>
          </div>
          <div className="flex space-x-3">
            <Button
              variant="outline"
              fullWidth
              onClick={() => setShowModificationForm(false)}
            >
              Bekor qilish
            </Button>
            <Button
              variant="default"
              fullWidth
              iconName="Check"
              iconPosition="left"
            >
              Tasdiqlash
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderModification;