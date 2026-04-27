import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const CustomerTestimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
  {
    id: 1,
    name: "Aziza Karimova",
    location: "Chilonzor, Toshkent",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_151368a39-1763300195344.png",
    avatarAlt: "Professional headshot of Uzbek woman with warm smile wearing traditional embroidered dress and modern hijab",
    rating: 5,
    date: "2025-01-15",
    comment: "Pizza Up - bu bizning oilamizning sevimli joyi! Har hafta dam olish kunlari buyurtma beramiz. Pizzalar har doim issiq va mazali yetib keladi. Bolalarim Margherita va Pepperoni pizzalarini juda yaxshi ko'radilar. Xizmat ham a'lo darajada!",
    orderCount: 23,
    verified: true
  },
  {
    id: 2,
    name: "Sardor Rahimov",
    location: "Yunusobod, Toshkent",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1cf01c511-1763293461836.png",
    avatarAlt: "Professional headshot of Uzbek businessman with confident smile wearing formal navy suit and white shirt",
    rating: 5,
    date: "2025-01-18",
    comment: "Ofisimiz uchun har doim Pizza Up dan buyurtma qilamiz. Katta guruhlar uchun maxsus to'plamlar juda qulay. Yetkazib berish tez va ishonchli. O'zbek Fusion pizza - bu ajoyib! Mahalliy ta'm va italyan sifati birlashgan.",
    orderCount: 45,
    verified: true
  },
  {
    id: 3,
    name: "Malika Tursunova",
    location: "Mirzo Ulug'bek, Toshkent",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1e283a179-1763298142070.png",
    avatarAlt: "Professional headshot of young Uzbek woman with bright smile wearing modern casual attire and stylish headscarf",
    rating: 5,
    date: "2025-01-20",
    comment: "Ramazon oyida iftorlik uchun maxsus to'plamlarni buyurtma qildik. Juda mamnun qoldik! Halal sertifikati va sifatli ingredientlar bizning oilamiz uchun muhim. Namoz vaqtidan keyin yetkazib berishdi. Rahmat!",
    orderCount: 12,
    verified: true
  },
  {
    id: 4,
    name: "Bobur Alimov",
    location: "Sergeli, Toshkent",
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1c10a621b-1763292054615.png",
    avatarAlt: "Professional headshot of middle-aged Uzbek man with friendly expression wearing traditional chapan and doppi hat",
    rating: 5,
    date: "2025-01-22",
    comment: "O\'g\'limning tug\'ilgan kunini nishonladik. Pizza Up dan maxsus to\'plam buyurtma qildik. Bolalar juda xursand bo\'lishdi! Bepul tort va dekoratsiya ham bor edi. Xizmat a\'lo! Keyingi bayramda ham sizdan buyurtma qilamiz.",
    orderCount: 8,
    verified: true
  }];


  const stats = [
  { icon: "Users", value: "50,000+", label: "Mamnun Mijozlar" },
  { icon: "Star", value: "4.9/5", label: "O\'rtacha Reyting" },
  { icon: "MessageCircle", value: "12,000+", label: "Ijobiy Sharhlar" },
  { icon: "Award", value: "98%", label: "Takroriy Buyurtmalar" }];


  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-warning/10 text-warning px-4 py-2 rounded-full mb-4">
            <Icon name="MessageCircle" size={18} />
            <span className="text-sm font-medium">Mijozlar Fikri</span>
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Mijozlarimiz Biz Haqimizda
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Minglab oilalar bizga ishonadi va har kuni buyurtma beradi
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-12">
          {stats?.map((stat, index) =>
          <div
            key={index}
            className="bg-card rounded-2xl p-6 shadow-lg border border-border text-center hover:shadow-xl transition-shadow">

              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icon name={stat?.icon} size={32} color="var(--color-primary)" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat?.value}</div>
              <div className="text-sm text-muted-foreground">{stat?.label}</div>
            </div>
          )}
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-card rounded-3xl shadow-2xl border border-border overflow-hidden">
            <div className="grid md:grid-cols-3">
              <div className="md:col-span-2 p-8 lg:p-12">
                <div className="flex items-start space-x-4 mb-6">
                  <div className="relative flex-shrink-0">
                    <Image
                      src={testimonials?.[activeTestimonial]?.avatar}
                      alt={testimonials?.[activeTestimonial]?.avatarAlt}
                      className="w-20 h-20 rounded-2xl object-cover" />

                    {testimonials?.[activeTestimonial]?.verified &&
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-success rounded-full flex items-center justify-center border-4 border-card">
                        <Icon name="CheckCircle" size={16} color="white" />
                      </div>
                    }
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-2xl font-semibold text-foreground">
                        {testimonials?.[activeTestimonial]?.name}
                      </h3>
                      <div className="flex items-center space-x-1">
                        {[...Array(testimonials?.[activeTestimonial]?.rating)]?.map((_, i) =>
                        <Icon key={i} name="Star" size={20} color="var(--color-warning)" />
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={14} />
                        <span>{testimonials?.[activeTestimonial]?.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="ShoppingBag" size={14} />
                        <span>{testimonials?.[activeTestimonial]?.orderCount} buyurtma</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Icon name="Quote" size={32} color="var(--color-primary)" className="opacity-50" />
                  </div>
                  <p className="text-foreground text-lg leading-relaxed">
                    {testimonials?.[activeTestimonial]?.comment}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-border">
                  <div className="text-sm text-muted-foreground">
                    {new Date(testimonials[activeTestimonial].date)?.toLocaleDateString('uz-UZ', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="w-10 h-10 rounded-lg bg-surface hover:bg-primary/10 flex items-center justify-center transition-colors">
                      <Icon name="ThumbsUp" size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-lg bg-surface hover:bg-primary/10 flex items-center justify-center transition-colors">
                      <Icon name="Share2" size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-surface p-6 space-y-3 overflow-y-auto max-h-96">
                {testimonials?.map((testimonial, index) =>
                <button
                  key={testimonial?.id}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-full text-left p-4 rounded-xl transition-all ${
                  activeTestimonial === index ?
                  'bg-primary text-primary-foreground shadow-lg' :
                  'bg-card hover:bg-card/80'}`
                  }>

                    <div className="flex items-center space-x-3">
                      <Image
                      src={testimonial?.avatar}
                      alt={testimonial?.avatarAlt}
                      className="w-12 h-12 rounded-lg object-cover" />

                      <div className="flex-1 min-w-0">
                        <div className="font-semibold truncate">{testimonial?.name}</div>
                        <div className="text-sm opacity-80 truncate">{testimonial?.location}</div>
                      </div>
                      {testimonial?.verified &&
                    <Icon name="CheckCircle" size={16} color={activeTestimonial === index ? "white" : "var(--color-success)"} />
                    }
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default CustomerTestimonials;