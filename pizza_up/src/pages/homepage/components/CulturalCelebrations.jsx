import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CulturalCelebrations = () => {
  const celebrations = [
  {
    id: 1,
    title: "Ramazon Maxsus Menyu",
    description: "Iftorlik uchun maxsus tayyorlangan oilaviy to'plamlar. Halal sertifikatlangan va an'anaviy ta'mlar bilan.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_191a5cbee-1763666465942.png",
    imageAlt: "Special Ramadan family meal package with multiple pizzas, fresh salads and traditional beverages arranged on festive table",
    icon: "Moon",
    color: "bg-accent",
    discount: "25% chegirma",
    validUntil: "2025-04-15"
  },
  {
    id: 2,
    title: "Navroz Bayrami",
    description: "Bahor bayramini nishonlash uchun yangi va maxsus pizzalar. Oilaviy bayramlar uchun katta to\'plamlar.",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1e0c059e1-1763666467438.png",
    imageAlt: "Navroz celebration feast with colorful pizzas, spring vegetables and festive decorations on traditional Uzbek tablecloth",
    icon: "Flower",
    color: "bg-success",
    discount: "Bepul yetkazish",
    validUntil: "2025-03-21"
  },
  {
    id: 3,
    title: "Tug\'ilgan Kun Maxsus",
    description: "Bolalar va kattalar uchun maxsus tug\'ilgan kun to\'plamlari. Sovg\'alar va dekoratsiya bilan.",
    image: "https://images.unsplash.com/photo-1731284499129-74fa55aeeef9",
    imageAlt: "Birthday celebration special with decorated pizzas, colorful balloons, party decorations and gift packages for children and adults",
    icon: "Gift",
    color: "bg-primary",
    discount: "Bepul tort",
    validUntil: "Doim mavjud"
  }];


  return (
    <section className="py-16 bg-gradient-to-br from-surface via-background to-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
            <Icon name="Sparkles" size={18} />
            <span className="text-sm font-medium">Madaniy Bayramlar</span>
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Bayramlaringizni Biz Bilan Nishonlang
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            O'zbek an'analari va bayramlariga hurmat bilan maxsus tayyorlangan to'plamlar
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {celebrations?.map((celebration) =>
          <div
            key={celebration?.id}
            className="group bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover:shadow-2xl transition-all duration-300">

              <div className="relative h-64 overflow-hidden">
                <Image
                src={celebration?.image}
                alt={celebration?.imageAlt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />

                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"></div>
                
                <div className="absolute top-4 right-4">
                  <div className={`${celebration?.color} text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg`}>
                    {celebration?.discount}
                  </div>
                </div>

                <div className="absolute bottom-4 left-4">
                  <div className={`w-12 h-12 ${celebration?.color} rounded-xl flex items-center justify-center shadow-lg`}>
                    <Icon name={celebration?.icon} size={24} color="white" />
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-foreground mb-2">
                    {celebration?.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {celebration?.description}
                  </p>
                </div>

                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="Calendar" size={16} />
                  <span>Amal qiladi: {celebration?.validUntil}</span>
                </div>

                <Button variant="outline" fullWidth iconName="ArrowRight" iconPosition="right">
                  Batafsil Ma'lumot
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-lg border border-border">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full">
                <Icon name="CheckCircle" size={18} />
                <span className="text-sm font-medium">100% Halal Sertifikatlangan</span>
              </div>
              <h3 className="font-display text-3xl font-bold text-foreground">
                Islomiy Qadriyatlarga Hurmat
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Barcha mahsulotlarimiz halal sertifikatiga ega. Ramazon oyida maxsus iftorlik to'plamlari va namoz vaqtlariga mos yetkazib berish xizmati mavjud.
              </p>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" className="mt-0.5" />
                  <span className="text-foreground">Halal go'sht va ingredientlar</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" className="mt-0.5" />
                  <span className="text-foreground">Namoz vaqtlariga mos yetkazish</span>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" className="mt-0.5" />
                  <span className="text-foreground">Ramazon maxsus menyusi</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_129295106-1763666463112.png"
                  alt="Halal certified kitchen with professional chefs preparing fresh pizzas using authentic halal ingredients and traditional cooking methods"
                  className="w-full h-full object-cover" />

              </div>
              <div className="absolute -bottom-4 -right-4 bg-success text-white p-6 rounded-2xl shadow-2xl">
                <div className="text-4xl font-bold">100%</div>
                <div className="text-sm">Halal</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default CulturalCelebrations;