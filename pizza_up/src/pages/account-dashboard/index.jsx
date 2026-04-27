import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import ProfileCard from './components/ProfileCard';
import StatsCard from './components/StatsCard';
import OrderHistoryCard from './components/OrderHistoryCard';
import FavoritesCard from './components/FavoritesCard';
import LoyaltyCard from './components/LoyaltyCard';
import FamilyMembersCard from './components/FamilyMembersCard';
import ScheduledOrdersCard from './components/ScheduledOrdersCard';
import PaymentMethodsCard from './components/PaymentMethodsCard';
import AddressBookCard from './components/AddressBookCard';
import ReferralCard from './components/ReferralCard';
import CorporateAccountCard from './components/CorporateAccountCard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AccountDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const userData = {
    name: "Aziz Rahimov",
    email: "aziz.rahimov@example.com",
    phone: "+998 90 123 4567",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c10a621b-1763292054615.png",
    avatarAlt: "Professional headshot of Uzbek man with short black hair wearing navy blue shirt smiling warmly at camera",
    defaultAddress: "Amir Temur ko'chasi, 15-uy, Toshkent",
    memberSince: "15 Yanvar 2023",
    membershipTier: "Oltin a\'zo",
    loyaltyPoints: 2450
  };

  const statsData = [
  {
    id: 1,
    icon: "ShoppingCart",
    iconColor: "var(--color-primary)",
    bgColor: "bg-primary/10",
    value: "47",
    label: "Jami buyurtmalar",
    trend: 12
  },
  {
    id: 2,
    icon: "Heart",
    iconColor: "var(--color-error)",
    bgColor: "bg-error/10",
    value: "12",
    label: "Sevimli pitsa",
    trend: 3
  },
  {
    id: 3,
    icon: "Star",
    iconColor: "var(--color-warning)",
    bgColor: "bg-warning/10",
    value: "2,450",
    label: "Sodiqlik ballari",
    trend: 8
  },
  {
    id: 4,
    icon: "Percent",
    iconColor: "var(--color-success)",
    bgColor: "bg-success/10",
    value: "15%",
    label: "Chegirma darajasi",
    trend: 5
  }];


  const orderHistory = [
  {
    id: 1,
    name: "Oilaviy to\'plam",
    items: "2x Margarita, 1x Pepperoni, 1x Vegetarian",
    date: "18 Noyabr 2025",
    total: "285,000 so'm",
    status: "Yetkazildi",
    address: "Amir Temur ko'chasi, 15-uy",
    image: "https://images.unsplash.com/photo-1549118060-fd6cb65d5a15",
    imageAlt: "Delicious family pizza combo with three different pizzas including Margherita with fresh basil, Pepperoni with melted cheese, and colorful Vegetarian pizza with assorted vegetables on wooden table"
  },
  {
    id: 2,
    name: "Maxsus Pepperoni",
    items: "1x Katta Pepperoni, qo'shimcha pishloq",
    date: "15 Noyabr 2025",
    total: "95,000 so'm",
    status: "Yetkazildi",
    address: "Amir Temur ko'chasi, 15-uy",
    image: "https://images.unsplash.com/photo-1590133728822-cc311f9c280f",
    imageAlt: "Large pepperoni pizza with extra cheese showing perfectly melted mozzarella and crispy pepperoni slices arranged in circular pattern on golden brown crust"
  },
  {
    id: 3,
    name: "Vegetarian Deluxe",
    items: "1x O'rta Vegetarian, ikkita ichimlik",
    date: "10 Noyabr 2025",
    total: "78,000 so'm",
    status: "Bekor qilindi",
    address: "Amir Temur ko'chasi, 15-uy",
    image: "https://images.unsplash.com/photo-1717049955354-3c5a26affe6b",
    imageAlt: "Medium vegetarian deluxe pizza topped with fresh bell peppers, mushrooms, olives, onions, and tomatoes on melted cheese with two refreshing beverages on side"
  }];


  const favoritePizzas = [
  {
    id: 1,
    name: "Mening maxsus Margarita",
    customizations: "Qo'shimcha pishloq, rayhon, zaytun moyi",
    price: "85,000 so'm",
    rating: 4.9,
    orderCount: 8,
    image: "https://images.unsplash.com/photo-1703784022146-b72677752ce5",
    imageAlt: "Custom Margherita pizza with extra cheese showing stretchy mozzarella, fresh basil leaves, and drizzled olive oil on perfectly baked thin crust"
  },
  {
    id: 2,
    name: "Go\'shtli maxsus",
    customizations: "Pepperoni, kolbasa, tovuq, qo'shimcha sous",
    price: "105,000 so'm",
    rating: 4.8,
    orderCount: 5,
    image: "https://images.unsplash.com/photo-1717049955368-abce63945ee0",
    imageAlt: "Meat lovers special pizza loaded with pepperoni slices, Italian sausage, grilled chicken pieces, and extra sauce on thick golden crust"
  },
  {
    id: 3,
    name: "Sabzavotli sog\'lom",
    customizations: "Barcha sabzavotlar, kam pishloq, yupqa xamir",
    price: "72,000 so'm",
    rating: 4.7,
    orderCount: 6,
    image: "https://images.unsplash.com/photo-1608424406467-ff8e17a1498e",
    imageAlt: "Healthy vegetable pizza with all vegetables including colorful bell peppers, mushrooms, tomatoes, onions, light cheese on thin crispy crust"
  },
  {
    id: 4,
    name: "Dengiz mahsulotlari",
    customizations: "Krevetka, kalmar, qo'shimcha chesnok",
    price: "125,000 so'm",
    rating: 4.9,
    orderCount: 4,
    image: "https://images.unsplash.com/photo-1620981430749-fc60d05bccbb",
    imageAlt: "Seafood pizza featuring fresh shrimp, tender squid rings, extra garlic, and herbs on white sauce base with melted cheese"
  }];


  const loyaltyData = {
    tier: "Oltin",
    currentPoints: 2450,
    nextTierPoints: 3000,
    availableRewards: 8,
    activeDiscounts: 3
  };

  const familyMembers = [
  {
    id: 1,
    name: "Aziz Rahimov",
    relation: "O\'zim",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c10a621b-1763292054615.png",
    avatarAlt: "Professional headshot of Uzbek man with short black hair wearing navy blue shirt smiling warmly at camera",
    preferences: ["Achchiq", "Go\'shtli"]
  },
  {
    id: 2,
    name: "Dilnoza Rahimova",
    relation: "Xotinim",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1d48526bd-1763295298208.png",
    avatarAlt: "Professional portrait of Uzbek woman with long dark hair wearing elegant white blouse with warm friendly smile",
    preferences: ["Vegetarian", "Kam pishloq"]
  },
  {
    id: 3,
    name: "Sardor Rahimov",
    relation: "O\'g\'lim",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_19f873bd7-1763292907737.png",
    avatarAlt: "Young Uzbek boy with short black hair wearing casual blue t-shirt with cheerful expression and bright smile",
    preferences: ["Pepperoni", "Qo\'shimcha pishloq"]
  }];


  const scheduledOrders = [
  {
    id: 1,
    name: "Haftalik oilaviy kechki ovqat",
    items: "2x Katta pitsa (tanlov)",
    schedule: "Har juma, 19:00",
    frequency: "Haftalik",
    price: "180,000 so'm",
    address: "Amir Temur ko'chasi, 15-uy",
    active: true
  },
  {
    id: 2,
    name: "Ish kunlari tushlik",
    items: "1x O'rta pitsa, ichimlik",
    schedule: "Dush-Jum, 13:00",
    frequency: "Kunlik",
    price: "65,000 so'm",
    address: "Mustaqillik ko'chasi, 42-ofis",
    active: true
  }];


  const paymentMethods = [
  {
    id: 1,
    type: "Uzcard",
    details: "**** **** **** 4567",
    isDefault: true
  },
  {
    id: 2,
    type: "Humo",
    details: "**** **** **** 8901",
    isDefault: false
  },
  {
    id: 3,
    type: "Naqd pul",
    details: "Yetkazib berish paytida to\'lash",
    isDefault: false
  }];


  const addresses = [
  {
    id: 1,
    label: "Uy",
    type: "Uy",
    fullAddress: "Amir Temur ko'chasi, 15-uy, 3-qavat, 12-xonadon, Toshkent",
    instructions: "Eshik qo'ng'irog'ini bosing, lift ishlamaydi",
    isDefault: true
  },
  {
    id: 2,
    label: "Ish joyi",
    type: "Ofis",
    fullAddress: "Mustaqillik ko'chasi, 42-bino, 5-qavat, 502-xona, Toshkent",
    instructions: "Qabulxonaga qo\'ng\'iroq qiling",
    isDefault: false
  },
  {
    id: 3,
    label: "Ota-onam uyi",
    type: "Uy",
    fullAddress: "Navoi ko'chasi, 28-uy, Toshkent",
    instructions: "Orqa eshikdan kiring",
    isDefault: false
  }];


  const referralData = {
    code: "AZIZ2025",
    bonusAmount: "50,000 so'm",
    totalReferrals: 12,
    successfulReferrals: 8,
    earnedPoints: 400
  };

  const corporateData = {
    companyName: "Tech Solutions LLC",
    accountType: "Premium korporativ",
    teamMembers: 25,
    monthlyOrders: 48,
    remainingBudget: "2,500,000 so'm",
    nextBillingDate: "01 Dekabr 2025",
    corporateDiscount: 20
  };

  const tabs = [
  { id: 'overview', label: 'Umumiy ko\'rinish', icon: 'LayoutDashboard' },
  { id: 'orders', label: 'Buyurtmalar', icon: 'ShoppingCart' },
  { id: 'favorites', label: 'Sevimlilar', icon: 'Heart' },
  { id: 'family', label: 'Oila', icon: 'Users' },
  { id: 'scheduled', label: 'Rejalashtirilgan', icon: 'Calendar' },
  { id: 'payment', label: 'To\'lov', icon: 'CreditCard' },
  { id: 'addresses', label: 'Manzillar', icon: 'MapPin' },
  { id: 'loyalty', label: 'Sodiqlik', icon: 'Award' },
  { id: 'referral', label: 'Taklif', icon: 'Gift' },
  { id: 'corporate', label: 'Korporativ', icon: 'Building2' }];


  const handleEditProfile = () => {
    console.log('Edit profile clicked');
  };

  const handleReorder = (orderId) => {
    console.log('Reorder:', orderId);
  };

  const handleViewOrderDetails = (orderId) => {
    console.log('View order details:', orderId);
  };

  const handleOrderFavorite = (favoriteId) => {
    console.log('Order favorite:', favoriteId);
  };

  const handleRemoveFavorite = (favoriteId) => {
    console.log('Remove favorite:', favoriteId);
  };

  const handleRedeemRewards = () => {
    console.log('Redeem rewards clicked');
  };

  const handleAddFamilyMember = () => {
    console.log('Add family member clicked');
  };

  const handleEditFamilyMember = (memberId) => {
    console.log('Edit family member:', memberId);
  };

  const handleEditScheduledOrder = (orderId) => {
    console.log('Edit scheduled order:', orderId);
  };

  const handleCancelScheduledOrder = (orderId) => {
    console.log('Cancel scheduled order:', orderId);
  };

  const handleAddPaymentMethod = () => {
    console.log('Add payment method clicked');
  };

  const handleRemovePaymentMethod = (methodId) => {
    console.log('Remove payment method:', methodId);
  };

  const handleSetDefaultPayment = (methodId) => {
    console.log('Set default payment:', methodId);
  };

  const handleAddAddress = () => {
    console.log('Add address clicked');
  };

  const handleEditAddress = (addressId) => {
    console.log('Edit address:', addressId);
  };

  const handleRemoveAddress = (addressId) => {
    console.log('Remove address:', addressId);
  };

  const handleSetDefaultAddress = (addressId) => {
    console.log('Set default address:', addressId);
  };

  const handleShareReferral = () => {
    console.log('Share referral clicked');
  };

  const handleManageTeam = () => {
    console.log('Manage team clicked');
  };

  const handleViewBudget = () => {
    console.log('View budget clicked');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="font-display text-4xl font-bold text-foreground mb-2">Hisob boshqaruvi</h1>
            <p className="text-muted-foreground">Shaxsiy ma'lumotlaringiz va buyurtmalaringizni boshqaring</p>
          </div>

          <div className="mb-8">
            <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
              {tabs?.map((tab) =>
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap transition-all duration-300 ${
                activeTab === tab?.id ?
                'bg-primary text-primary-foreground shadow-md' :
                'bg-surface text-foreground hover:bg-primary/10'}`
                }>

                  <Icon name={tab?.icon} size={18} />
                  <span className="text-sm font-medium">{tab?.label}</span>
                </button>
              )}
            </div>
          </div>

          {activeTab === 'overview' &&
          <div className="space-y-6">
              <ProfileCard user={userData} onEdit={handleEditProfile} />
              <StatsCard stats={statsData} />
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                  <OrderHistoryCard
                  orders={orderHistory?.slice(0, 3)}
                  onReorder={handleReorder}
                  onViewDetails={handleViewOrderDetails} />

                </div>
                <div>
                  <LoyaltyCard loyalty={loyaltyData} onRedeem={handleRedeemRewards} />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ReferralCard referralData={referralData} onShare={handleShareReferral} />
                <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                      <Icon name="TrendingUp" size={24} color="var(--color-success)" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">Tez havolalar</h3>
                      <p className="text-sm text-muted-foreground">Tez-tez ishlatiladigan amallar</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline" fullWidth iconName="ShoppingCart" iconPosition="left">
                      Yangi buyurtma berish
                    </Button>
                    <Button variant="outline" fullWidth iconName="MapPin" iconPosition="left">
                      Yaqin restoran topish
                    </Button>
                    <Button variant="outline" fullWidth iconName="Phone" iconPosition="left">
                      Qo'llab-quvvatlash bilan bog'lanish
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          }

          {activeTab === 'orders' &&
          <OrderHistoryCard
            orders={orderHistory}
            onReorder={handleReorder}
            onViewDetails={handleViewOrderDetails} />

          }

          {activeTab === 'favorites' &&
          <FavoritesCard
            favorites={favoritePizzas}
            onOrder={handleOrderFavorite}
            onRemove={handleRemoveFavorite} />

          }

          {activeTab === 'family' &&
          <FamilyMembersCard
            members={familyMembers}
            onAddMember={handleAddFamilyMember}
            onEditMember={handleEditFamilyMember} />

          }

          {activeTab === 'scheduled' &&
          <ScheduledOrdersCard
            scheduledOrders={scheduledOrders}
            onEdit={handleEditScheduledOrder}
            onCancel={handleCancelScheduledOrder} />

          }

          {activeTab === 'payment' &&
          <PaymentMethodsCard
            paymentMethods={paymentMethods}
            onAddMethod={handleAddPaymentMethod}
            onRemoveMethod={handleRemovePaymentMethod}
            onSetDefault={handleSetDefaultPayment} />

          }

          {activeTab === 'addresses' &&
          <AddressBookCard
            addresses={addresses}
            onAddAddress={handleAddAddress}
            onEditAddress={handleEditAddress}
            onRemoveAddress={handleRemoveAddress}
            onSetDefault={handleSetDefaultAddress} />

          }

          {activeTab === 'loyalty' &&
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <LoyaltyCard loyalty={loyaltyData} onRedeem={handleRedeemRewards} />
              <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-6">Mavjud mukofotlar</h3>
                <div className="space-y-4">
                  {[
                { id: 1, name: "Bepul katta pitsa", points: 500, icon: "Pizza" },
                { id: 2, name: "20% chegirma", points: 300, icon: "Percent" },
                { id: 3, name: "Bepul yetkazib berish", points: 200, icon: "Truck" },
                { id: 4, name: "Bepul ichimlik", points: 100, icon: "Coffee" }]?.
                map((reward) =>
                <div key={reward?.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors duration-300">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                          <Icon name={reward?.icon} size={20} color="var(--color-primary)" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground">{reward?.name}</h4>
                          <p className="text-sm text-muted-foreground">{reward?.points} ball kerak</p>
                        </div>
                      </div>
                      <Button
                    variant={loyaltyData?.currentPoints >= reward?.points ? "default" : "outline"}
                    size="sm"
                    disabled={loyaltyData?.currentPoints < reward?.points}>

                        {loyaltyData?.currentPoints >= reward?.points ? "Olish" : "Yetarli emas"}
                      </Button>
                    </div>
                )}
                </div>
              </div>
            </div>
          }

          {activeTab === 'referral' &&
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ReferralCard referralData={referralData} onShare={handleShareReferral} />
              <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                <h3 className="font-display text-xl font-bold text-foreground mb-6">Taklif tarixi</h3>
                <div className="space-y-4">
                  {[
                { id: 1, name: "Jasur Karimov", date: "15 Noyabr 2025", status: "Faol", earned: "50,000 so'm" },
                { id: 2, name: "Malika Tursunova", date: "10 Noyabr 2025", status: "Faol", earned: "50,000 so'm" },
                { id: 3, name: "Bobur Aliyev", date: "05 Noyabr 2025", status: "Kutilmoqda", earned: "-" }]?.
                map((referral) =>
                <div key={referral?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                      <div>
                        <h4 className="font-semibold text-foreground">{referral?.name}</h4>
                        <p className="text-sm text-muted-foreground">{referral?.date}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    referral?.status === 'Faol' ? 'text-success bg-success/10' : 'text-warning bg-warning/10'}`
                    }>
                          {referral?.status}
                        </span>
                        <p className="text-sm font-medium text-foreground mt-1">{referral?.earned}</p>
                      </div>
                    </div>
                )}
                </div>
              </div>
            </div>
          }

          {activeTab === 'corporate' &&
          <div className="space-y-6">
              <CorporateAccountCard
              corporateData={corporateData}
              onManageTeam={handleManageTeam}
              onViewBudget={handleViewBudget} />

              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                  <h3 className="font-display text-xl font-bold text-foreground mb-6">Oxirgi jamoa buyurtmalari</h3>
                  <div className="space-y-4">
                    {[
                  { id: 1, member: "Sardor Umarov", date: "18 Noyabr 2025", amount: "85,000 so'm" },
                  { id: 2, member: "Nilufar Sharipova", date: "17 Noyabr 2025", amount: "72,000 so'm" },
                  { id: 3, member: "Timur Yusupov", date: "16 Noyabr 2025", amount: "95,000 so'm" }]?.
                  map((order) =>
                  <div key={order?.id} className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div>
                          <h4 className="font-semibold text-foreground">{order?.member}</h4>
                          <p className="text-sm text-muted-foreground">{order?.date}</p>
                        </div>
                        <p className="font-medium text-foreground">{order?.amount}</p>
                      </div>
                  )}
                  </div>
                </div>

                <div className="bg-card rounded-xl shadow-sm border border-border p-6">
                  <h3 className="font-display text-xl font-bold text-foreground mb-6">Byudjet statistikasi</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-surface rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Umumiy byudjet</p>
                      <p className="text-2xl font-bold text-foreground">5,000,000 so'm</p>
                    </div>
                    <div className="p-4 bg-surface rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Sarflangan</p>
                      <p className="text-2xl font-bold text-error">2,500,000 so'm</p>
                      <div className="w-full bg-muted rounded-full h-2 mt-2">
                        <div className="bg-error h-full rounded-full" style={{ width: '50%' }} />
                      </div>
                    </div>
                    <div className="p-4 bg-surface rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">O'rtacha buyurtma</p>
                      <p className="text-2xl font-bold text-foreground">52,083 so'm</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          }
        </div>
      </main>
      <Footer />
    </div>);

};

export default AccountDashboard;