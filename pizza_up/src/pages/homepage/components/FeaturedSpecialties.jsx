import React from 'react';
import { Link } from 'react-router-dom';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedSpecialties = () => {
  const specialties = [
  {
    id: 1,
    name: "Quattro Formaggi",
    description: "To'rt xil premium pishloq: mozzarella, gorgonzola, parmesan va ricotta",
    image: "https://images.unsplash.com/photo-1728819230331-1731ca2db65b",
    imageAlt: "Quattro Formaggi pizza with four types of premium cheese melted perfectly on thin crispy crust with golden edges",
    price: "55,000",
    rating: 4.9,
    reviews: 234,
    prepTime: "20-25 min",
    tags: ["Vegetarian", "Mashhur"]
  },
  {
    id: 2,
    name: "Pepperoni Klassik",
    description: "Halal pepperoni, mozzarella va maxsus pomidor sousi",
    image: "https://images.unsplash.com/photo-1714894692264-1fd9e09970d2",
    imageAlt: "Classic pepperoni pizza with halal meat slices, melted mozzarella cheese and rich tomato sauce on traditional Italian crust",
    price: "48,000",
    rating: 4.8,
    reviews: 456,
    prepTime: "18-22 min",
    tags: ["Halal", "Klassik"]
  },
  {
    id: 3,
    name: "Samarqand Maxsus",
    description: "Mahalliy qo'y go'shti, qizil piyoz, pomidor va o'zbek ziravorlari",
    image: "https://images.unsplash.com/photo-1717049955205-c0144206e3d6",
    imageAlt: "Samarkand special pizza topped with seasoned local lamb meat, red onions, fresh tomatoes and traditional Uzbek spices",
    price: "62,000",
    rating: 5.0,
    reviews: 189,
    prepTime: "25-30 min",
    tags: ["O\'zbek Fusion", "Yangi"]
  },
  {
    id: 4,
    name: "Vegetariana Deluxe",
    description: "Yangi sabzavotlar: qalampir, qo'ziqorin, zaytun, pomidor va basil",
    image: "https://images.unsplash.com/photo-1717049955354-3c5a26affe6b",
    imageAlt: "Deluxe vegetarian pizza loaded with fresh bell peppers, mushrooms, olives, tomatoes and basil leaves on cheese base",
    price: "42,000",
    rating: 4.7,
    reviews: 312,
    prepTime: "15-20 min",
    tags: ["Vegetarian", "Sog\'lom"]
  }];


  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full mb-4">
            <Icon name="Star" size={18} />
            <span className="text-sm font-medium">Maxsus Taomlar</span>
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Oshpazlarimizning Tanlovi
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Eng yaxshi ingredientlar va an'anaviy retseptlar bilan tayyorlangan maxsus pizzalar
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {specialties?.map((pizza) =>
          <div
            key={pizza?.id}
            className="group bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

              <div className="relative h-64 overflow-hidden">
                <Image
                src={pizza?.image}
                alt={pizza?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  {pizza?.tags?.map((tag, index) =>
                <span
                  key={index}
                  className="bg-background/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-xs font-medium">

                      {tag}
                    </span>
                )}
                </div>
                <button className="absolute top-4 right-4 w-10 h-10 bg-background/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-error/90 hover:text-white transition-colors group/heart">
                  <Icon name="Heart" size={20} />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {pizza?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {pizza?.description}
                  </p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-1 text-warning">
                    <Icon name="Star" size={16} />
                    <span className="font-semibold">{pizza?.rating}</span>
                    <span className="text-muted-foreground">({pizza?.reviews})</span>
                  </div>
                  <div className="flex items-center space-x-1 text-muted-foreground">
                    <Icon name="Clock" size={16} />
                    <span>{pizza?.prepTime}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="text-2xl font-bold text-primary">{pizza?.price} so'm</div>
                  <Button variant="default" size="sm" iconName="Plus" iconPosition="left">
                    Qo'shish
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="text-center">
          <Link to="/interactive-menu">
            <Button variant="outline" size="lg" iconName="ArrowRight" iconPosition="right">
              Barcha Pizzalarni Ko'rish
            </Button>
          </Link>
        </div>
      </div>
    </section>);

};

export default FeaturedSpecialties;