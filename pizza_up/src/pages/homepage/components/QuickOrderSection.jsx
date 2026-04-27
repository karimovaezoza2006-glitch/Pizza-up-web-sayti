import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const QuickOrderSection = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryZone, setDeliveryZone] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [zoneResult, setZoneResult] = useState(null);

  const quickCategories = [
    { id: 1, name: "Klassik", icon: "Pizza", count: 12 },
    { id: 2, name: "O\'zbek Fusion", icon: "Flame", count: 8 },
    { id: 3, name: "Oilaviy", icon: "Users", count: 6 },
    { id: 4, name: "Vegetarian", icon: "Leaf", count: 10 }
  ];

  const handleZoneCheck = () => {
    setIsChecking(true);
    setTimeout(() => {
      setZoneResult({
        available: true,
        time: "25-30 daqiqa",
        fee: "Bepul yetkazib berish"
      });
      setIsChecking(false);
    }, 1500);
  };

  return (
    <section className="bg-surface py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-bold text-foreground mb-4">
              Tez Buyurtma Berish
            </h2>
            <p className="text-muted-foreground text-lg">
              Sevimli pizzangizni bir necha daqiqada buyurtma qiling
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Icon name="MapPin" size={24} color="var(--color-primary)" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">Yetkazib Berish Zonasi</h3>
                  <p className="text-sm text-muted-foreground">Manzilingizni tekshiring</p>
                </div>
              </div>

              <div className="space-y-4">
                <Input
                  type="text"
                  label="Manzil yoki tuman nomi"
                  placeholder="Masalan: Chilonzor, Yunusobod"
                  value={deliveryZone}
                  onChange={(e) => setDeliveryZone(e?.target?.value)}
                />
                <Button
                  variant="default"
                  fullWidth
                  loading={isChecking}
                  iconName="Search"
                  iconPosition="left"
                  onClick={handleZoneCheck}
                  disabled={!deliveryZone}
                >
                  Zonani Tekshirish
                </Button>

                {zoneResult && (
                  <div className="bg-success/10 border border-success/20 rounded-xl p-4 space-y-2">
                    <div className="flex items-center space-x-2 text-success">
                      <Icon name="CheckCircle" size={20} />
                      <span className="font-semibold">Yetkazib berish mavjud!</span>
                    </div>
                    <div className="text-sm text-foreground space-y-1">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Yetkazish vaqti:</span>
                        <span className="font-medium">{zoneResult?.time}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Yetkazish narxi:</span>
                        <span className="font-medium text-success">{zoneResult?.fee}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                  <Icon name="Phone" size={24} color="var(--color-accent)" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">Telefon Orqali Buyurtma</h3>
                  <p className="text-sm text-muted-foreground">Tez va qulay</p>
                </div>
              </div>

              <div className="space-y-4">
                <Input
                  type="tel"
                  label="Telefon raqamingiz"
                  placeholder="+998 90 123 45 67"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e?.target?.value)}
                />
                <Button
                  variant="outline"
                  fullWidth
                  iconName="PhoneCall"
                  iconPosition="left"
                  disabled={!phoneNumber}
                >
                  Qo'ng'iroq Qilish
                </Button>

                <div className="pt-4 border-t border-border">
                  <div className="text-center text-sm text-muted-foreground mb-3">
                    Yoki to'g'ridan-to'g'ri qo'ng'iroq qiling
                  </div>
                  <a href="tel:+998711234567" className="flex items-center justify-center space-x-2 text-primary hover:text-primary/80 transition-colors">
                    <Icon name="Phone" size={20} />
                    <span className="text-2xl font-bold">+998 71 123 4567</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
            <h3 className="font-display text-2xl font-semibold text-foreground mb-6 text-center">
              Kategoriyalar Bo'yicha Tanlash
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickCategories?.map((category) => (
                <button
                  key={category?.id}
                  className="group bg-surface hover:bg-primary/10 rounded-xl p-6 transition-all duration-300 border border-border hover:border-primary"
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-16 h-16 bg-primary/10 group-hover:bg-primary/20 rounded-2xl flex items-center justify-center transition-colors">
                      <Icon name={category?.icon} size={32} color="var(--color-primary)" />
                    </div>
                    <div className="text-center">
                      <div className="font-semibold text-foreground">{category?.name}</div>
                      <div className="text-sm text-muted-foreground">{category?.count} ta pizza</div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuickOrderSection;