import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const CulturalFusion = () => {
  const fusionPizzas = [
  {
    name: "Samarqand Special",
    image: "https://images.unsplash.com/photo-1727198826805-e2db1bc7b47b",
    imageAlt: "Gourmet fusion pizza with traditional Uzbek spices and Italian mozzarella on wooden board in modern restaurant setting with garnish",
    italianBase: "Klassik Margherita asosi",
    uzbekTwist: "Samarqand piyozi va mahalliy ziravorlar",
    description: "Italiya mozzarellasi va Samarqandning mashhur shirin piyozi - bu ikki madaniyatning mukammal uyg\'unligi. Mahalliy ziravorlar pitsaga noyob ta\'m beradi.",
    popularity: "95%"
  },
  {
    name: "Toshkent Fusion",
    image: "https://images.unsplash.com/photo-1730130220400-0eb516d874f6",
    imageAlt: "Creative fusion pizza topped with local Uzbek vegetables and Italian cheese on rustic wooden table with traditional Uzbek textile background",
    italianBase: "Quattro Formaggi",
    uzbekTwist: "Mahalliy ko\'katlar va qalampir",
    description: "To'rt xil italyan pishloqi va O'zbekistonning eng yaxshi ko'katlari. Rayhon, jambil va ukrop pitsaga yangilik beradi.",
    popularity: "92%"
  },
  {
    name: "Farg\'ona Garden",
    image: "https://images.unsplash.com/photo-1600346019001-8d56d1b51d59",
    imageAlt: "Vegetarian fusion pizza with fresh vegetables from Fergana valley and Italian herbs on ceramic plate in garden setting",
    italianBase: "Vegetariana",
    uzbekTwist: "Farg\'ona sabzavotlari",
    description: "Farg\'ona vodiysining boy sabzavotlari va italyan zaytun moyi. Vegetarianlar uchun mukammal tanlov.",
    popularity: "88%"
  }];


  const culturalValues = [
  {
    icon: "Heart",
    title: "Oilaviy qadriyatlar",
    uzbek: "O\'zbek madaniyatida oila birinchi o\'rinda",
    italian: "Italiyada ham oila - hayotning markazi",
    fusion: "Biz har bir buyurtmani oilaviy bayram kabi qabul qilamiz"
  },
  {
    icon: "Users",
    title: "Mehmondo'stlik",
    uzbek: "O'zbek mehmondo'stligi dunyo bo'ylab mashhur",
    italian: "Italiyaliklar ham mehmonlarni samimiy kutib olishadi",
    fusion: "Har bir mijoz bizning uyimizga kelgan mehmon"
  },
  {
    icon: "Sparkles",
    title: "Sifat va an'ana",
    uzbek: "O'zbeklar sifatli mahsulotlarni qadrlaydi",
    italian: "Italiyada sifat - bu an'ana",
    fusion: "Biz ikki madaniyatning eng yaxshi tomonlarini birlashtiramiz"
  },
  {
    icon: "Leaf",
    title: "Tabiiy mahsulotlar",
    uzbek: "O\'zbekistonda organik fermerchilik rivojlangan",
    italian: "Italiya - tabiiy ingredientlar vatani",
    fusion: "Faqat tabiiy va sog\'lom ingredientlar"
  }];


  const respectPrinciples = [
  {
    title: "Halol sertifikatlangan",
    description: "Barcha mahsulotlarimiz halol standartlariga javob beradi",
    icon: "ShieldCheck"
  },
  {
    title: "Mahalliy ta\'mlar",
    description: "O\'zbek ta\'mlariga moslashtirilgan retseptlar",
    icon: "Heart"
  },
  {
    title: "Oilaviy atmosfera",
    description: "Har bir restoran - bu oilaviy muhit",
    icon: "Home"
  },
  {
    title: "Madaniy bayramlar",
    description: "Ramazon va milliy bayramlarda maxsus menyular",
    icon: "Calendar"
  }];


  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="Globe" size={20} color="var(--color-primary)" />
            <span className="text-primary font-medium text-sm">Madaniy uyg'unlik</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Ikki madaniyat, bir ta'm
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Italiya san'ati va O'zbek mehmondo'stligining go'zal birlashishi
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {fusionPizzas?.map((pizza, index) =>
          <div key={index} className="bg-background rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300">
              <div className="relative h-64 overflow-hidden">
                <Image
                src={pizza?.image}
                alt={pizza?.imageAlt}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />

                <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-2 rounded-full text-sm font-semibold">
                  {pizza?.popularity} mashhur
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl font-bold text-foreground mb-4">
                  {pizza?.name}
                </h3>
                <div className="space-y-3 mb-4">
                  <div className="flex items-start space-x-3">
                    <Icon name="Pizza" size={20} color="var(--color-primary)" className="flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-foreground">Italyan asosi:</div>
                      <div className="text-sm text-muted-foreground">{pizza?.italianBase}</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Icon name="Sparkles" size={20} color="var(--color-accent)" className="flex-shrink-0 mt-0.5" />
                    <div>
                      <div className="text-sm font-medium text-foreground">O'zbek ta'mi:</div>
                      <div className="text-sm text-muted-foreground">{pizza?.uzbekTwist}</div>
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {pizza?.description}
                </p>
              </div>
            </div>
          )}
        </div>

        <div className="bg-background rounded-2xl border border-border p-8 lg:p-12 mb-20">
          <h3 className="font-display text-3xl font-bold text-foreground text-center mb-12">
            Umumiy qadriyatlar
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {culturalValues?.map((value, index) =>
            <div key={index} className="bg-surface rounded-xl p-6 border border-border">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon name={value?.icon} size={24} color="var(--color-primary)" />
                  </div>
                  <h4 className="font-semibold text-foreground text-xl">{value?.title}</h4>
                </div>
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <Icon name="MapPin" size={16} color="var(--color-accent)" className="flex-shrink-0 mt-1" />
                    <p className="text-sm text-muted-foreground">{value?.uzbek}</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Icon name="MapPin" size={16} color="var(--color-primary)" className="flex-shrink-0 mt-1" />
                    <p className="text-sm text-muted-foreground">{value?.italian}</p>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Icon name="Heart" size={16} color="var(--color-success)" className="flex-shrink-0 mt-1" />
                    <p className="text-sm font-medium text-foreground">{value?.fusion}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl font-bold text-foreground mb-4">
              Madaniy hurmat tamoyillari
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Biz O'zbek madaniyati va qadriyatlarini chuqur hurmat qilamiz
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {respectPrinciples?.map((principle, index) =>
            <div key={index} className="bg-background rounded-xl p-6 text-center border border-border hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={principle?.icon} size={32} color="var(--color-primary)" />
                </div>
                <h4 className="font-semibold text-foreground text-lg mb-2">{principle?.title}</h4>
                <p className="text-muted-foreground text-sm">{principle?.description}</p>
              </div>
            )}
          </div>

          <div className="bg-background rounded-xl p-8 border border-border">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1">
                <h4 className="font-display text-2xl font-bold text-foreground mb-4">
                  Ramazon muborak!
                </h4>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Ramazon oyida biz maxsus menyular tayyorlaymiz. Iftorlik uchun oilaviy to'plamlar, taraveh namozidan keyin yetkazib berish xizmati va maxsus chegirmalar.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="flex items-center space-x-2 bg-surface px-4 py-2 rounded-lg border border-border">
                    <Icon name="Clock" size={16} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-foreground">Iftor vaqtida yetkazish</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-surface px-4 py-2 rounded-lg border border-border">
                    <Icon name="Users" size={16} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-foreground">Oilaviy to'plamlar</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-surface px-4 py-2 rounded-lg border border-border">
                    <Icon name="Percent" size={16} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-foreground">Maxsus chegirmalar</span>
                  </div>
                </div>
              </div>
              <div className="relative w-full lg:w-80 h-64 rounded-xl overflow-hidden">
                <Image
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1746d6e6c-1763666466074.png"
                  alt="Traditional Uzbek family gathering for iftar meal with pizza and traditional dishes on decorated table with Islamic decorations"
                  className="w-full h-full object-cover" />

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default CulturalFusion;