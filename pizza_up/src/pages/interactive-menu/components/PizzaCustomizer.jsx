import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const PizzaCustomizer = ({ pizza, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState('medium');
  const [selectedCrust, setSelectedCrust] = useState('classic');
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [quantity, setQuantity] = useState(1);

  const sizes = [
    { id: 'small', label: 'Kichik', size: '25 sm', price: 0, multiplier: 0.8 },
    { id: 'medium', label: "O\'rta", size: '30 sm', price: 0, multiplier: 1 },
    { id: 'large', label: 'Katta', size: '35 sm', price: 15000, multiplier: 1.3 },
    { id: 'xlarge', label: 'Juda katta', size: '40 sm', price: 25000, multiplier: 1.6 }
  ];

  const crusts = [
    { id: 'classic', label: 'Klassik', price: 0 },
    { id: 'thin', label: 'Yupqa', price: 0 },
    { id: 'thick', label: 'Qalin', price: 5000 },
    { id: 'cheese-stuffed', label: 'Pishloqli', price: 12000 }
  ];

  const toppings = [
    { id: 'extra-cheese', label: 'Qo\'shimcha pishloq', price: 8000, icon: 'Cheese' },
    { id: 'pepperoni', label: 'Pepperoni', price: 10000, icon: 'Beef' },
    { id: 'mushrooms', label: 'Qo\'ziqorin', price: 6000, icon: 'Mushroom' },
    { id: 'olives', label: 'Zaytun', price: 5000, icon: 'Circle' },
    { id: 'bell-peppers', label: 'Bulg\'ori qalampiri', price: 5000, icon: 'Pepper' },
    { id: 'onions', label: 'Piyoz', price: 4000, icon: 'Circle' },
    { id: 'tomatoes', label: 'Pomidor', price: 5000, icon: 'Cherry' },
    { id: 'basil', label: 'Rayhon', price: 3000, icon: 'Leaf' }
  ];

  const toggleTopping = (toppingId) => {
    setSelectedToppings(prev =>
      prev?.includes(toppingId)
        ? prev?.filter(id => id !== toppingId)
        : [...prev, toppingId]
    );
  };

  const calculateTotalPrice = () => {
    const basePrice = pizza?.discount ? pizza?.discountedPrice : pizza?.price;
    const sizeMultiplier = sizes?.find(s => s?.id === selectedSize)?.multiplier || 1;
    const crustPrice = crusts?.find(c => c?.id === selectedCrust)?.price || 0;
    const toppingsPrice = selectedToppings?.reduce((sum, toppingId) => {
      const topping = toppings?.find(t => t?.id === toppingId);
      return sum + (topping?.price || 0);
    }, 0);

    return Math.round((basePrice * sizeMultiplier + crustPrice + toppingsPrice) * quantity);
  };

  const handleAddToCart = () => {
    const customization = {
      pizza,
      size: sizes?.find(s => s?.id === selectedSize),
      crust: crusts?.find(c => c?.id === selectedCrust),
      toppings: selectedToppings?.map(id => toppings?.find(t => t?.id === id)),
      quantity,
      totalPrice: calculateTotalPrice()
    };
    onAddToCart(customization);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/50 backdrop-blur-sm">
      <div className="bg-background rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-background border-b border-border px-6 py-4 flex items-center justify-between z-10">
          <h2 className="font-display text-2xl font-bold text-foreground">Pitsani sozlash</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-lg transition-colors duration-300"
          >
            <Icon name="X" size={24} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="relative h-80 rounded-xl overflow-hidden">
                <Image
                  src={pizza?.image}
                  alt={pizza?.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-2">{pizza?.name}</h3>
                <p className="text-sm text-muted-foreground">{pizza?.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Ruler" size={20} color="var(--color-primary)" />
                  <span>O'lcham tanlang</span>
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {sizes?.map((size) => (
                    <button
                      key={size?.id}
                      onClick={() => setSelectedSize(size?.id)}
                      className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                        selectedSize === size?.id
                          ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="font-semibold text-foreground">{size?.label}</div>
                      <div className="text-xs text-muted-foreground">{size?.size}</div>
                      {size?.price > 0 && (
                        <div className="text-xs text-primary font-medium mt-1">
                          +{size?.price?.toLocaleString('uz-UZ')} so'm
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Cookie" size={20} color="var(--color-primary)" />
                  <span>Xamir turi</span>
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {crusts?.map((crust) => (
                    <button
                      key={crust?.id}
                      onClick={() => setSelectedCrust(crust?.id)}
                      className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                        selectedCrust === crust?.id
                          ? 'border-primary bg-primary/10' :'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="font-semibold text-foreground text-sm">{crust?.label}</div>
                      {crust?.price > 0 && (
                        <div className="text-xs text-primary font-medium mt-1">
                          +{crust?.price?.toLocaleString('uz-UZ')} so'm
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-display text-lg font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Plus" size={20} color="var(--color-primary)" />
                  <span>Qo'shimcha ingredientlar</span>
                </h4>
                <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-2">
                  {toppings?.map((topping) => (
                    <button
                      key={topping?.id}
                      onClick={() => toggleTopping(topping?.id)}
                      className={`p-3 rounded-lg border-2 transition-all duration-300 ${
                        selectedToppings?.includes(topping?.id)
                          ? 'border-success bg-success/10' :'border-border hover:border-success/50'
                      }`}
                    >
                      <div className="flex items-center space-x-2 mb-1">
                        <Icon name={topping?.icon} size={16} />
                        <span className="font-medium text-foreground text-sm">{topping?.label}</span>
                      </div>
                      <div className="text-xs text-primary font-medium">
                        +{topping?.price?.toLocaleString('uz-UZ')} so'm
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <span className="font-display text-lg font-semibold text-foreground">Miqdor</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-lg bg-background border border-border hover:bg-primary hover:text-primary-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center"
                >
                  <Icon name="Minus" size={18} />
                </button>
                <span className="text-xl font-bold text-foreground w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-lg bg-background border border-border hover:bg-primary hover:text-primary-foreground transition-all duration-300 flex items-center justify-center"
                >
                  <Icon name="Plus" size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Asosiy narx ({sizes?.find(s => s?.id === selectedSize)?.label})</span>
                <span>{Math.round((pizza?.discount ? pizza?.discountedPrice : pizza?.price) * sizes?.find(s => s?.id === selectedSize)?.multiplier)?.toLocaleString('uz-UZ')} so'm</span>
              </div>
              {crusts?.find(c => c?.id === selectedCrust)?.price > 0 && (
                <div className="flex justify-between text-muted-foreground">
                  <span>Xamir ({crusts?.find(c => c?.id === selectedCrust)?.label})</span>
                  <span>{crusts?.find(c => c?.id === selectedCrust)?.price?.toLocaleString('uz-UZ')} so'm</span>
                </div>
              )}
              {selectedToppings?.length > 0 && (
                <div className="flex justify-between text-muted-foreground">
                  <span>Qo'shimchalar ({selectedToppings?.length})</span>
                  <span>
                    {selectedToppings?.reduce((sum, id) => sum + (toppings?.find(t => t?.id === id)?.price || 0), 0)?.toLocaleString('uz-UZ')} so'm
                  </span>
                </div>
              )}
              <div className="pt-2 border-t border-border flex justify-between items-center">
                <span className="font-display text-lg font-bold text-foreground">Jami</span>
                <span className="text-2xl font-bold text-primary">
                  {calculateTotalPrice()?.toLocaleString('uz-UZ')} so'm
                </span>
              </div>
            </div>

            <Button
              variant="default"
              fullWidth
              size="lg"
              iconName="ShoppingCart"
              iconPosition="left"
              onClick={handleAddToCart}
              className="mt-4"
            >
              Savatga qo'shish
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PizzaCustomizer;