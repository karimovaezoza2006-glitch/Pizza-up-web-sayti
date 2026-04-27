import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const featuredPizzas = [
  {
    id: 1,
    name: "Margherita Klassik",
    description: "San Marzano pomidorlari, mozzarella, fresh basil va premium olive oil bilan tayyorlangan an'anaviy italyan pizza",
    image: "https://images.unsplash.com/photo-1677357861085-2e5b33fdd8f9",
    imageAlt: "Classic Margherita pizza with fresh mozzarella cheese, bright red tomato sauce, and green basil leaves on wooden serving board",
    price: "45,000",
    badge: "Eng mashhur",
    badgeColor: "bg-accent"
  },
  {
    id: 2,
    name: "O\'zbek Fusion",
    description: "Mahalliy ta'mlar bilan italyan an'analari: qo'y go'shti, qazi, piyoz va maxsus achchiq sous",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_14e38570f-1763666461509.png",
    imageAlt: "Specialty fusion pizza topped with seasoned lamb meat, traditional sausage, caramelized onions and spicy sauce on crispy crust",
    price: "65,000",
    badge: "Yangi",
    badgeColor: "bg-success"
  },
  {
    id: 3,
    name: "Oilaviy Bayram",
    description: "Katta oila uchun maxsus: 4 xil pizza, salat va ichimliklar. 8-10 kishilik to'plam",
    image: "https://images.unsplash.com/photo-1594179047519-f347310d3322",
    imageAlt: "Large family feast spread with four different pizzas, fresh salads, and beverages arranged on festive table setting",
    price: "180,000",
    badge: "Chegirma -20%",
    badgeColor: "bg-error"
  }];


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPizzas?.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handleSlideChange = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>
      <div className="container mx-auto px-4 py-16 lg:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full border border-success/20">
              <Icon name="CheckCircle" size={18} />
              <span className="text-sm font-medium">100% Halal Sertifikatlangan</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Italyan Ta'mi,
                <span className="text-primary block">O'zbek Qalbi</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Premium ingredientlar va an'anaviy usullar bilan tayyorlangan pizza. Toshkent bo'ylab 30 daqiqada yetkazib berish. Oilangiz uchun eng yaxshi tanlov.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/interactive-menu">
                <Button variant="default" size="lg" iconName="UtensilsCrossed" iconPosition="left" className="w-full sm:w-auto">
                  Menuni Ko'rish
                </Button>
              </Link>
              <Link to="/order-tracking">
                <Button variant="outline" size="lg" iconName="MapPin" iconPosition="left" className="w-full sm:w-auto">
                  Buyurtmani Kuzatish
                </Button>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">30+</div>
                <div className="text-sm text-muted-foreground mt-1">Filiallar</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground mt-1">Mijozlar</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">4.9★</div>
                <div className="text-sm text-muted-foreground mt-1">Reyting</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={featuredPizzas?.[currentSlide]?.image}
                alt={featuredPizzas?.[currentSlide]?.imageAlt}
                className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"></div>
              
              <div className="absolute top-6 right-6">
                <div className={`${featuredPizzas?.[currentSlide]?.badgeColor} text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg`}>
                  {featuredPizzas?.[currentSlide]?.badge}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="font-display text-3xl font-bold mb-2">
                  {featuredPizzas?.[currentSlide]?.name}
                </h3>
                <p className="text-white/90 mb-4 line-clamp-2">
                  {featuredPizzas?.[currentSlide]?.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold">{featuredPizzas?.[currentSlide]?.price} so'm</div>
                  <Button variant="default" size="sm" iconName="ShoppingCart" iconPosition="left">
                    Buyurtma Berish
                  </Button>
                </div>
              </div>
            </div>

            <div className="flex justify-center space-x-3 mt-6">
              {featuredPizzas?.map((_, index) =>
              <button
                key={index}
                onClick={() => handleSlideChange(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                currentSlide === index ? 'w-8 bg-primary' : 'w-2 bg-muted'}`
                }
                aria-label={`Slayd ${index + 1}ga o'tish`} />

              )}
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;