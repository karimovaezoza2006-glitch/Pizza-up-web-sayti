import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CartSidebar = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const calculateSubtotal = () => {
    return cartItems?.reduce((sum, item) => sum + (item?.totalPrice || item?.price * item?.quantity), 0);
  };

  const deliveryFee = 15000;
  const calculateTotal = () => calculateSubtotal() + deliveryFee;

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-foreground/50 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 bottom-0 w-full md:w-96 bg-background shadow-2xl z-50 flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="font-display text-2xl font-bold text-foreground flex items-center space-x-2">
            <Icon name="ShoppingCart" size={24} color="var(--color-primary)" />
            <span>Savat</span>
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-colors duration-300"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        {cartItems?.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mb-4">
              <Icon name="ShoppingCart" size={48} color="var(--color-muted-foreground)" />
            </div>
            <h3 className="font-display text-xl font-semibold text-foreground mb-2">
              Savat bo'sh
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              Menyudan mahsulotlarni tanlang va buyurtma bering
            </p>
            <Button variant="default" onClick={onClose}>
              Menyuga qaytish
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems?.map((item, index) => (
                <div key={index} className="bg-surface rounded-lg p-4 border border-border">
                  <div className="flex space-x-3">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item?.pizza?.image || item?.image}
                        alt={item?.pizza?.imageAlt || item?.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground mb-1 truncate">
                        {item?.pizza?.name || item?.name}
                      </h4>
                      {item?.size && (
                        <p className="text-xs text-muted-foreground">
                          {item?.size?.label} • {item?.crust?.label}
                        </p>
                      )}
                      {item?.toppings && item?.toppings?.length > 0 && (
                        <p className="text-xs text-muted-foreground">
                          +{item?.toppings?.length} qo'shimcha
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-bold text-primary">
                          {(item?.totalPrice || item?.price * item?.quantity)?.toLocaleString('uz-UZ')} so'm
                        </span>
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => onUpdateQuantity(index, Math.max(1, item?.quantity - 1))}
                            className="w-7 h-7 rounded bg-background border border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center"
                          >
                            <Icon name="Minus" size={14} />
                          </button>
                          <span className="font-semibold text-foreground w-6 text-center">
                            {item?.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(index, item?.quantity + 1)}
                            className="w-7 h-7 rounded bg-background border border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center"
                          >
                            <Icon name="Plus" size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => onRemoveItem(index)}
                      className="p-1 hover:bg-error/10 rounded transition-colors duration-300"
                    >
                      <Icon name="Trash2" size={18} color="var(--color-error)" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-border p-6 space-y-4 bg-surface">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <span>Oraliq jami</span>
                  <span>{calculateSubtotal()?.toLocaleString('uz-UZ')} so'm</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Yetkazib berish</span>
                  <span>{deliveryFee?.toLocaleString('uz-UZ')} so'm</span>
                </div>
                <div className="pt-2 border-t border-border flex justify-between items-center">
                  <span className="font-display text-lg font-bold text-foreground">Jami</span>
                  <span className="text-2xl font-bold text-primary">
                    {calculateTotal()?.toLocaleString('uz-UZ')} so'm
                  </span>
                </div>
              </div>

              <Button
                variant="default"
                fullWidth
                size="lg"
                iconName="CreditCard"
                iconPosition="left"
                onClick={onCheckout}
              >
                To'lovga o'tish
              </Button>

              <p className="text-xs text-center text-muted-foreground">
                Yetkazib berish vaqti: 30-45 daqiqa
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default CartSidebar;