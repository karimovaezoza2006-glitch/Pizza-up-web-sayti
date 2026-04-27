import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MenuFilters from './components/MenuFilters';
import PizzaCard from './components/PizzaCard';
import PizzaCustomizer from './components/PizzaCustomizer';
import FamilyPackageCard from './components/FamilyPackageCard';
import CartSidebar from './components/CartSidebar';

const InteractiveMenu = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDietaryFilters, setActiveDietaryFilters] = useState([]);
  const [activeSpiceLevel, setActiveSpiceLevel] = useState('none');
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('pizzas');

  const pizzaMenu = [
  {
    id: 1,
    name: "Margherita Klassik",
    description: "Italiya an'analariga sodiq qolgan klassik pitsa. Yangi pomidor sousi, premium mozzarella va rayhon barglari.",
    image: "https://images.unsplash.com/photo-1677357903776-6a5c18c729e6",
    imageAlt: "Classic Margherita pizza with fresh mozzarella cheese, tomato sauce, and basil leaves on wooden board",
    price: 65000,
    category: 'classic',
    size: "O'rta (30 sm)",
    prepTime: 15,
    spiceLevel: 'none',
    spiceLevelLabel: 'Achchiqsiz',
    isHalal: true,
    isVegetarian: true,
    isNew: false,
    ingredients: ["Mozzarella", "Pomidor sousi", "Rayhon", "Zaytun moyi"]
  },
  {
    id: 2,
    name: "Samarqand Fusion",
    description: "O'zbek ta'mlari bilan italyan usulining uyg'unligi. Qo\'y go\'shti, piyoz va mahalliy ziravorlar.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_103a03253-1763666463982.png",
    imageAlt: "Uzbek fusion pizza topped with lamb meat, caramelized onions, and local spices on traditional stone plate",
    price: 85000,
    discount: 15,
    discountedPrice: 72250,
    category: 'uzbek-fusion',
    size: "O'rta (30 sm)",
    prepTime: 20,
    spiceLevel: 'medium',
    spiceLevelLabel: "O\'rtacha",
    isHalal: true,
    isVegetarian: false,
    isNew: true,
    ingredients: ["Qo'y go'shti", "Piyoz", "Zira", "Mozzarella", "Qalampir"]
  },
  {
    id: 3,
    name: "Pepperoni Premium",
    description: "Italyan pepperoni kolbasasi va ikki xil pishloq aralashmasi. Eng mashhur tanlov.",
    image: "https://images.unsplash.com/photo-1554136812-8b7875b188b2",
    imageAlt: "Premium pepperoni pizza with double cheese blend, crispy pepperoni slices covering entire surface",
    price: 75000,
    category: 'classic',
    size: "O'rta (30 sm)",
    prepTime: 18,
    spiceLevel: 'mild',
    spiceLevelLabel: 'Engil',
    isHalal: true,
    isVegetarian: false,
    isNew: false,
    ingredients: ["Pepperoni", "Mozzarella", "Cheddar", "Pomidor sousi"]
  },
  {
    id: 4,
    name: "Vegetarian Bog'",
    description: "Yangi sabzavotlar va ko\'katlar bilan to\'ldirilgan sog\'lom tanlov. Vegetarianlar uchun ideal.",
    image: "https://images.unsplash.com/photo-1717049955354-3c5a26affe6b",
    imageAlt: "Fresh vegetarian pizza loaded with colorful bell peppers, mushrooms, olives, tomatoes and herbs",
    price: 60000,
    category: 'vegetarian',
    size: "O'rta (30 sm)",
    prepTime: 15,
    spiceLevel: 'none',
    spiceLevelLabel: 'Achchiqsiz',
    isHalal: true,
    isVegetarian: true,
    isNew: false,
    ingredients: ["Qo\'ziqorin", "Qalampir", "Zaytun", "Pomidor", "Piyoz"]
  },
  {
    id: 5,
    name: "Toshkent Achchiq",
    image: "https://images.unsplash.com/photo-1708319477370-624ef10833a2",
    imageAlt: "Spicy Tashkent style pizza with hot peppers, jalapeños, and chili flakes on melted cheese",
    description: "Achchiq sevuvchilar uchun maxsus retsept. Jalapeno, achchiq qalampir va o'tkir sous.",
    price: 70000,
    category: 'uzbek-fusion',
    size: "O'rta (30 sm)",
    prepTime: 18,
    spiceLevel: 'hot',
    spiceLevelLabel: 'Achchiq',
    isHalal: true,
    isVegetarian: false,
    isNew: true,
    ingredients: ["Mol go\'shti", "Jalapeno", "Achchiq qalampir", "Mozzarella", "Achchiq sous"]
  },
  {
    id: 6,
    name: "Oilaviy Katta",
    description: "Butun oila uchun mo\'ljallangan katta pitsa. Turli xil ingredientlar bilan.",
    image: "https://images.unsplash.com/photo-1511091252864-6d6841e35878",
    imageAlt: "Extra large family size pizza with variety of toppings including meats, vegetables and multiple cheeses",
    price: 120000,
    category: 'family',
    size: "Juda katta (40 sm)",
    prepTime: 25,
    spiceLevel: 'mild',
    spiceLevelLabel: 'Engil',
    isHalal: true,
    isVegetarian: false,
    isNew: false,
    ingredients: ["Pepperoni", "Qo\'ziqorin", "Qalampir", "Piyoz", "Zaytun", "Mozzarella"]
  },
  {
    id: 7,
    name: "Quattro Formaggi",
    description: "To'rt xil premium pishloq: mozzarella, gorgonzola, parmesan va ricotta.",
    image: "https://images.unsplash.com/photo-1709410466452-fc2f66621b11",
    imageAlt: "Four cheese pizza with mozzarella, gorgonzola, parmesan and ricotta creating creamy white surface",
    price: 80000,
    category: 'classic',
    size: "O'rta (30 sm)",
    prepTime: 16,
    spiceLevel: 'none',
    spiceLevelLabel: 'Achchiqsiz',
    isHalal: true,
    isVegetarian: true,
    isNew: false,
    ingredients: ["Mozzarella", "Gorgonzola", "Parmesan", "Ricotta"]
  },
  {
    id: 8,
    name: "Farg\'ona Kabob",
    description: "Farg\'ona uslubidagi kabob go\'shti va mahalliy ziravorlar bilan tayyorlangan noyob pitsa.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_157b8746d-1763666461366.png",
    imageAlt: "Fergana style pizza topped with grilled kebab meat pieces, onions and traditional Uzbek spices",
    price: 90000,
    discount: 10,
    discountedPrice: 81000,
    category: 'uzbek-fusion',
    size: "O'rta (30 sm)",
    prepTime: 22,
    spiceLevel: 'medium',
    spiceLevelLabel: "O\'rtacha",
    isHalal: true,
    isVegetarian: false,
    isNew: true,
    ingredients: ["Kabob go\'shti", "Piyoz", "Pomidor", "Zira", "Mozzarella"]
  }];


  const familyPackages = [
  {
    id: 1,
    name: "Oilaviy Bayram Paketi",
    description: "Katta oila yoki do'stlar uchun ideal tanlov. To'liq bayram dasturxoni.",
    image: "https://images.unsplash.com/photo-1658223255517-6a0b475fdd7f",
    imageAlt: "Family celebration package with multiple large pizzas, side dishes and drinks arranged on festive table",
    originalPrice: 250000,
    discountedPrice: 200000,
    savings: 20,
    servings: 8,
    prepTime: 35,
    items: [
    "2 ta katta pitsa (tanlovingizcha)",
    "1 ta o'rta pitsa (tanlovingizcha)",
    "Kartoshka fri (katta)",
    "Salat (oilaviy)",
    "4 ta ichimlik (1.5L)"]

  },
  {
    id: 2,
    name: "Do\'stlar Uchrashuvi",
    description: "Do\'stlar bilan dam olish uchun ajoyib tanlov. Turli xil ta\'mlar.",
    image: "https://images.unsplash.com/photo-1714978444570-729693fde1f3",
    imageAlt: "Friends gathering package featuring assorted pizzas, appetizers and beverages for casual meetup",
    originalPrice: 180000,
    discountedPrice: 150000,
    savings: 17,
    servings: 6,
    prepTime: 30,
    items: [
    "2 ta o'rta pitsa (tanlovingizcha)",
    "Qanotchalar (12 dona)",
    "Sous to\'plami",
    "3 ta ichimlik (1L)"]

  },
  {
    id: 3,
    name: "Kichik Oila Paketi",
    description: "3-4 kishilik oila uchun qulay va tejamkor tanlov.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1a4ec8389-1763666461892.png",
    imageAlt: "Small family package with medium pizza, side salad and drinks perfect for intimate family dinner",
    originalPrice: 120000,
    discountedPrice: 100000,
    savings: 17,
    servings: 4,
    prepTime: 25,
    items: [
    "1 ta katta pitsa (tanlovingizcha)",
    "1 ta kichik pitsa (tanlovingizcha)",
    "Salat (kichik)",
    "2 ta ichimlik (0.5L)"]

  }];


  const filteredPizzas = useMemo(() => {
    return pizzaMenu?.filter((pizza) => {
      const matchesCategory = activeCategory === 'all' || pizza?.category === activeCategory;
      const matchesSearch = pizza?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      pizza?.description?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
      pizza?.ingredients?.some((ing) => ing?.toLowerCase()?.includes(searchQuery?.toLowerCase()));
      const matchesDietary = activeDietaryFilters?.length === 0 || activeDietaryFilters?.every((filter) => {
        if (filter === 'halal') return pizza?.isHalal;
        if (filter === 'vegetarian') return pizza?.isVegetarian;
        if (filter === 'new') return pizza?.isNew;
        if (filter === 'spicy') return pizza?.spiceLevel !== 'none';
        return true;
      });
      const matchesSpice = activeSpiceLevel === 'none' || pizza?.spiceLevel === activeSpiceLevel;

      return matchesCategory && matchesSearch && matchesDietary && matchesSpice;
    });
  }, [activeCategory, searchQuery, activeDietaryFilters, activeSpiceLevel]);

  const handleDietaryFilterToggle = (filterId) => {
    setActiveDietaryFilters((prev) =>
    prev?.includes(filterId) ?
    prev?.filter((id) => id !== filterId) :
    [...prev, filterId]
    );
  };

  const handleCustomize = (pizza) => {
    setSelectedPizza(pizza);
  };

  const handleQuickAdd = (pizza) => {
    setCartItems((prev) => [...prev, { ...pizza, quantity: 1 }]);
    setIsCartOpen(true);
  };

  const handleAddToCart = (customization) => {
    setCartItems((prev) => [...prev, customization]);
    setSelectedPizza(null);
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index, newQuantity) => {
    setCartItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated?.[index], quantity: newQuantity };
      return updated;
    });
  };

  const handleRemoveItem = (index) => {
    setCartItems((prev) => prev?.filter((_, i) => i !== index));
  };

  const handleCheckout = () => {
    alert("To'lov tizimi tez orada ishga tushadi!");
  };

  const handleSelectPackage = (pkg) => {
    setCartItems((prev) => [...prev, { ...pkg, quantity: 1, isPackage: true }]);
    setIsCartOpen(true);
  };

  return (
    <>
      <Helmet>
        <title>Interaktiv Menyu - Pizza Up | Premium Pitsa Yetkazib Berish</title>
        <meta name="description" content="Pizza Up interaktiv menyusi. Klassik italyan va o'zbek fusion pitsalarini tanlang, sozlang va buyurtma bering. Oilaviy paketlar va maxsus takliflar." />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-20">
          <section className="bg-gradient-to-br from-primary/10 via-background to-accent/5 py-12 border-b border-border">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Interaktiv Menyu
                </h1>
                <p className="text-lg text-muted-foreground mb-6">
                  O'zingizga mos pitsani tanlang, sozlang va buyurtma bering. Klassik italyan va o'zbek fusion ta'mlari.
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="flex items-center space-x-2 px-4 py-2 bg-success/10 rounded-lg border border-success/20">
                    <Icon name="CheckCircle" size={20} color="var(--color-success)" />
                    <span className="text-sm font-medium text-success">100% Halal</span>
                  </div>
                  <div className="flex items-center space-x-2 px-4 py-2 bg-primary/10 rounded-lg border border-primary/20">
                    <Icon name="Clock" size={20} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-primary">30-45 daqiqa</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setActiveTab('pizzas')}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    activeTab === 'pizzas' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-surface text-foreground hover:bg-primary/10'}`
                    }>

                    Pitsalar
                  </button>
                  <button
                    onClick={() => setActiveTab('packages')}
                    className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    activeTab === 'packages' ? 'bg-primary text-primary-foreground shadow-md' : 'bg-surface text-foreground hover:bg-primary/10'}`
                    }>

                    Oilaviy Paketlar
                  </button>
                </div>

                <Button
                  variant="default"
                  iconName="ShoppingCart"
                  iconPosition="left"
                  onClick={() => setIsCartOpen(true)}>

                  Savat ({cartItems?.length})
                </Button>
              </div>

              <div className="grid lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1">
                  <div className="sticky top-24">
                    <MenuFilters
                      activeCategory={activeCategory}
                      onCategoryChange={setActiveCategory}
                      searchQuery={searchQuery}
                      onSearchChange={setSearchQuery}
                      activeDietaryFilters={activeDietaryFilters}
                      onDietaryFilterToggle={handleDietaryFilterToggle}
                      activeSpiceLevel={activeSpiceLevel}
                      onSpiceLevelChange={setActiveSpiceLevel} />

                  </div>
                </div>

                <div className="lg:col-span-3">
                  {activeTab === 'pizzas' ?
                  <>
                      <div className="flex items-center justify-between mb-6">
                        <h2 className="font-display text-2xl font-bold text-foreground">
                          {filteredPizzas?.length} ta pitsa topildi
                        </h2>
                      </div>

                      {filteredPizzas?.length === 0 ?
                    <div className="text-center py-16">
                          <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
                            <Icon name="Search" size={48} color="var(--color-muted-foreground)" />
                          </div>
                          <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                            Hech narsa topilmadi
                          </h3>
                          <p className="text-muted-foreground mb-6">
                            Qidiruv so'rovingizni o'zgartiring yoki filtrlarni tozalang
                          </p>
                          <Button
                        variant="outline"
                        onClick={() => {
                          setActiveCategory('all');
                          setSearchQuery('');
                          setActiveDietaryFilters([]);
                          setActiveSpiceLevel('none');
                        }}>

                            Filtrlarni tozalash
                          </Button>
                        </div> :

                    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                          {filteredPizzas?.map((pizza) =>
                      <PizzaCard
                        key={pizza?.id}
                        pizza={pizza}
                        onCustomize={handleCustomize}
                        onQuickAdd={handleQuickAdd} />

                      )}
                        </div>
                    }
                    </> :

                  <>
                      <div className="mb-6">
                        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
                          Oilaviy Paketlar
                        </h2>
                        <p className="text-muted-foreground">
                          Oila va do'stlar bilan baham ko'ring. 20% gacha tejang!
                        </p>
                      </div>

                      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                        {familyPackages?.map((pkg) =>
                      <FamilyPackageCard
                        key={pkg?.id}
                        package={pkg}
                        onSelect={handleSelectPackage} />

                      )}
                      </div>
                    </>
                  }
                </div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-surface border-y border-border">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Icon name="Info" size={48} color="var(--color-primary)" className="mx-auto mb-4" />
                <h2 className="font-display text-3xl font-bold text-foreground mb-4">
                  Ingredientlar haqida ma'lumot
                </h2>
                <p className="text-muted-foreground mb-8">
                  Barcha ingredientlarimiz halal sertifikatlangan va yuqori sifatli. Biz mahalliy va import mahsulotlarni ehtiyotkorlik bilan tanlaymiz.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-background rounded-xl p-6 border border-border">
                    <Icon name="CheckCircle" size={32} color="var(--color-success)" className="mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">100% Halal</h3>
                    <p className="text-sm text-muted-foreground">
                      Barcha go'sht mahsulotlari halal sertifikatlangan
                    </p>
                  </div>
                  <div className="bg-background rounded-xl p-6 border border-border">
                    <Icon name="Leaf" size={32} color="var(--color-success)" className="mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">Yangi sabzavotlar</h3>
                    <p className="text-sm text-muted-foreground">
                      Har kuni yangi sabzavotlar bilan ta'minlanamiz
                    </p>
                  </div>
                  <div className="bg-background rounded-xl p-6 border border-border">
                    <Icon name="Award" size={32} color="var(--color-primary)" className="mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground mb-2">Premium sifat</h3>
                    <p className="text-sm text-muted-foreground">
                      Faqat yuqori sifatli import pishloqlar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />

        {selectedPizza &&
        <PizzaCustomizer
          pizza={selectedPizza}
          onClose={() => setSelectedPizza(null)}
          onAddToCart={handleAddToCart} />

        }

        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout} />

      </div>
    </>);

};

export default InteractiveMenu;