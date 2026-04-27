import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import OrderStatusTimeline from './components/OrderStatusTimeline';
import DeliveryMap from './components/DeliveryMap';
import DriverInfo from './components/DriverInfo';
import OrderSummary from './components/OrderSummary';
import NotificationPreferences from './components/NotificationPreferences';
import EstimatedDelivery from './components/EstimatedDelivery';
import OrderModification from './components/OrderModification';
import DeliveryPhotoConfirmation from './components/DeliveryPhotoConfirmation';
import RatingFeedback from './components/RatingFeedback';

const OrderTracking = () => {
  const [orderNumber, setOrderNumber] = useState('PU2025112001');
  const [showTrackingDetails, setShowTrackingDetails] = useState(true);
  const [currentStatus, setCurrentStatus] = useState('out_for_delivery');

  const orderStages = [
  {
    id: 'received',
    icon: 'CheckCircle',
    title: 'Buyurtma qabul qilindi',
    description: 'Buyurtmangiz muvaffaqiyatli qabul qilindi',
    timestamp: '19:15',
    estimatedTime: null
  },
  {
    id: 'preparing',
    icon: 'ChefHat',
    title: 'Tayyorlanmoqda',
    description: 'Oshpazlarimiz buyurtmangizni tayyorlayapti',
    timestamp: '19:20',
    estimatedTime: null
  },
  {
    id: 'baking',
    icon: 'Flame',
    title: 'Pishirilmoqda',
    description: 'Pitsangiz maxsus pechda pishirilmoqda',
    timestamp: '19:35',
    estimatedTime: null
  },
  {
    id: 'quality_check',
    icon: 'Shield',
    title: 'Sifat nazorati',
    description: 'Buyurtmangiz sifat tekshiruvidan o\'tmoqda',
    timestamp: '19:50',
    estimatedTime: null
  },
  {
    id: 'out_for_delivery',
    icon: 'Truck',
    title: 'Yo\'lda',
    description: 'Haydovchi buyurtmangizni yetkazib bermoqda',
    timestamp: '19:55',
    estimatedTime: '15-20 daqiqa'
  },
  {
    id: 'delivered',
    icon: 'Home',
    title: 'Yetkazib berildi',
    description: 'Buyurtmangiz muvaffaqiyatli yetkazib berildi',
    timestamp: null,
    estimatedTime: null
  }];


  const mockOrder = {
    orderNumber: 'PU2025112001',
    items: [
    {
      id: 1,
      name: 'Margherita Klassik',
      size: 'Katta (35 sm)',
      quantity: 2,
      price: 85000,
      image: "https://images.unsplash.com/photo-1677357903776-6a5c18c729e6",
      imageAlt: 'Margherita pizza with fresh mozzarella cheese, basil leaves and tomato sauce on wooden board'
    },
    {
      id: 2,
      name: 'Pepperoni Deluxe',
      size: 'O\'rtacha (30 sm)',
      quantity: 1,
      price: 95000,
      image: "https://images.unsplash.com/photo-1588959286493-eb5582aa5f39",
      imageAlt: 'Pepperoni pizza with melted cheese and spicy pepperoni slices arranged in circular pattern'
    }],

    subtotal: 265000,
    deliveryFee: 15000,
    discount: 20000,
    total: 260000,
    deliveryAddress: 'Yunusobod tumani, Amir Temur ko\'chasi, 15-uy, 4-qavat, 12-xonadon',
    specialInstructions: 'Iltimos, eshikni qo\'ng\'iroq qiling. Domofon ishlamaydi.'
  };

  const mockDriver = {
    name: 'Sardor Rahimov',
    photo: "https://images.unsplash.com/photo-1659353739175-eaa357d6be56",
    photoAlt: 'Professional delivery driver with friendly smile wearing Pizza Up uniform and cap',
    rating: 4.9,
    deliveries: 1247,
    vehicle: 'Honda Dio 110',
    plateNumber: '01 A 234 BC',
    phone: '+998901234567'
  };

  const mockDriverLocation = {
    lat: 41.3111,
    lng: 69.2797
  };

  const handleTrackOrder = () => {
    setShowTrackingDetails(true);
  };

  const handleRatingSubmit = (ratingData) => {
    console.log('Rating submitted:', ratingData);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Simulating real-time updates...');
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <Helmet>
        <title>Buyurtmani kuzatish - Pizza Up | Real vaqtda yetkazib berish kuzatuvi</title>
        <meta name="description" content="Pizza Up buyurtmangizni real vaqtda kuzating. Jonli xarita, haydovchi ma'lumotlari va aniq yetkazib berish vaqti bilan to'liq shaffoflik." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Buyurtmani kuzatish
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Buyurtmangizni real vaqtda kuzating va har bir bosqichdan xabardor bo'ling
                </p>
              </div>

              {!showTrackingDetails ?
              <div className="max-w-2xl mx-auto">
                  <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon name="Search" size={40} color="var(--color-primary)" />
                      </div>
                      <h2 className="font-display text-2xl font-semibold text-foreground mb-2">
                        Buyurtma raqamini kiriting
                      </h2>
                      <p className="text-muted-foreground">
                        Buyurtmangizni kuzatish uchun buyurtma raqamingizni kiriting
                      </p>
                    </div>

                    <div className="space-y-4">
                      <Input
                      label="Buyurtma raqami"
                      type="text"
                      placeholder="Masalan: PU2025112001"
                      value={orderNumber}
                      onChange={(e) => setOrderNumber(e?.target?.value)}
                      description="Buyurtma raqamini tasdiqlash emailida yoki SMS xabarida topishingiz mumkin" />

                      <Button
                      variant="default"
                      fullWidth
                      iconName="Search"
                      iconPosition="left"
                      onClick={handleTrackOrder}
                      disabled={!orderNumber}>

                        Buyurtmani kuzatish
                      </Button>
                    </div>

                    <div className="mt-8 p-4 bg-surface rounded-lg">
                      <div className="flex items-start space-x-3">
                        <Icon name="Info" size={18} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-medium text-foreground mb-1">
                            Buyurtma raqamini topa olmayapsizmi?
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Tasdiqlash emailingizni yoki SMS xabaringizni tekshiring. Yordam kerak bo'lsa, qo'llab-quvvatlash xizmatiga murojaat qiling.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div> :

              <div className="space-y-8">
                  <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-6 border border-primary/20">
                    <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                          <Icon name="Package" size={32} color="var(--color-primary)" />
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">Buyurtma raqami</p>
                          <p className="text-2xl font-bold text-foreground">#{orderNumber}</p>
                        </div>
                      </div>
                      <Button
                      variant="outline"
                      iconName="RefreshCw"
                      iconPosition="left"
                      onClick={() => console.log('Refreshing...')}>

                        Yangilash
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-8">
                      <EstimatedDelivery
                      estimatedTime="15-20"
                      orderTime="19:15"
                      trafficStatus="low" />


                      <OrderStatusTimeline
                      currentStatus={currentStatus}
                      orderStages={orderStages} />


                      <DeliveryMap
                      driverLocation={mockDriverLocation}
                      deliveryAddress={mockOrder?.deliveryAddress} />


                      {currentStatus === 'delivered' &&
                    <>
                          <DeliveryPhotoConfirmation
                        photo="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800"
                        timestamp="20:10, 20 Noyabr 2025"
                        location="Yunusobod tumani, Amir Temur ko'chasi, 15-uy" />

                          <RatingFeedback onSubmit={handleRatingSubmit} />
                        </>
                    }
                    </div>

                    <div className="space-y-8">
                      <DriverInfo driver={mockDriver} />
                      <OrderSummary order={mockOrder} />
                      <OrderModification
                      canModify={currentStatus === 'received' || currentStatus === 'preparing'}
                      modificationDeadline="19:25" />

                      <NotificationPreferences />
                    </div>
                  </div>

                  <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                    <h3 className="font-display text-xl font-semibold text-foreground mb-4">
                      Yordam kerakmi?
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Button
                      variant="outline"
                      fullWidth
                      iconName="Phone"
                      iconPosition="left"
                      onClick={() => window.location.href = 'tel:+998711234567'}>

                        Qo'ng'iroq qilish
                      </Button>
                      <Button
                      variant="outline"
                      fullWidth
                      iconName="MessageCircle"
                      iconPosition="left">

                        Jonli chat
                      </Button>
                      <Button
                      variant="outline"
                      fullWidth
                      iconName="HelpCircle"
                      iconPosition="left">

                        Yordam markazi
                      </Button>
                    </div>
                  </div>
                </div>
              }
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>);

};

export default OrderTracking;