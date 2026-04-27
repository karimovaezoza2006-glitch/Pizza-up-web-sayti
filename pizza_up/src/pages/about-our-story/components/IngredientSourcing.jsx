import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const IngredientSourcing = () => {
  const [activeTab, setActiveTab] = useState('local');

  const ingredients = {
    local: [
    {
      name: "Pomidor",
      source: "Toshkent viloyati fermer xo\'jaliklari",
      image: "https://images.unsplash.com/photo-1693946565918-72325e27e4af",
      imageAlt: "Fresh red ripe tomatoes on vine in wooden crate at local Uzbek farmer market with morning sunlight",
      quality: "Organik, kimyoviy o'g'itsiz",
      season: "Aprel - Oktyabr",
      description: "Mahalliy fermerlardan har kuni yangi yig'ilgan pomidorlar. Biz faqat to'liq pishgan va tabiiy ta'mga ega bo'lgan pomidorlarni tanlaymiz."
    },
    {
      name: "Piyoz",
      source: "Samarqand viloyati",
      image: "https://images.unsplash.com/photo-1678954157284-49ac98f2ae9d",
      imageAlt: "Fresh purple and white onions arranged in woven basket at traditional Uzbek bazaar with vendor in background",
      quality: "Premium navlar",
      season: "Yil davomida",
      description: "Samarqandning mashhur shirin piyozi - bu bizning maxsus ingredientimiz. Uning nozik ta\'mi pitsaga o\'ziga xos lazzat beradi."
    },
    {
      name: "Qalampir",
      source: "Farg\'ona vodiysi",
      image: "https://images.unsplash.com/photo-1574963835570-718bbefdbbe9",
      imageAlt: "Colorful fresh bell peppers red yellow green arranged on rustic wooden table in traditional Uzbek kitchen setting",
      quality: "Tabiiy, pestitsidsiz",
      season: "May - Sentyabr",
      description: "Farg'ona vodiysining boy tuproqlarida o'stirilgan qalampirlar. Har xil ranglar va ta'mlar - qizil, sariq va yashil."
    },
    {
      name: "Ko\'katlar",
      source: "Toshkent ekologik fermalari",
      image: "https://images.unsplash.com/photo-1696004972762-c4d82bc43c68",
      imageAlt: "Fresh green herbs basil parsley cilantro in wooden box at organic farm with water droplets on leaves",
      quality: "Organik sertifikatlangan",
      season: "Yil davomida",
      description: "Rayhon, jambil, ukrop va boshqa ko'katlar har kuni yangi yig'iladi. Ekologik toza sharoitda o'stirilgan."
    }],

    imported: [
    {
      name: "Mozzarella pishloq",
      source: "Italiya, Kampaniya mintaqasi",
      image: "https://images.unsplash.com/photo-1679224097364-6ab755802ca1",
      imageAlt: "Fresh white mozzarella cheese balls in ceramic bowl with basil leaves on marble counter in Italian style kitchen",
      quality: "DOP sertifikatlangan",
      certification: "Protected Designation of Origin",
      description: "Haqiqiy italyan mozzarella - bu bizning pitsalarimizning asosi. Har hafta Italiyadan maxsus sovutgichli konteynerda yetkazib olinadi."
    },
    {
      name: "Parmesan pishloq",
      source: "Italiya, Emilia-Romagna",
      image: "https://images.unsplash.com/photo-1710605726583-2ca232ba34c7",
      imageAlt: "Aged Parmesan cheese wheel being cut with traditional knife in Italian cheese cellar with wooden shelves",
      quality: "24 oy yetiltirilgan",
      certification: "Parmigiano-Reggiano DOP",
      description: "Kamida 24 oy yetiltirilgan Parmesan. Uning boy ta\'mi va teksturasi har bir pitsaga maxsus lazzat beradi."
    },
    {
      name: "Zaytun moyi",
      source: "Italiya, Toskana",
      image: "https://images.unsplash.com/photo-1611608927437-bc71ccd8c868",
      imageAlt: "Premium extra virgin olive oil in glass bottle with fresh olives and olive branch on rustic Italian wooden table",
      quality: "Extra Virgin",
      certification: "Cold-pressed, birinchi bosim",
      description: "Toskana zaytun bog'laridan kelgan premium sifatli zaytun moyi. Har bir tomchi - bu sof ta'm va sog'liq."
    },
    {
      name: "Italyan un",
      source: "Italiya, Emilia-Romagna",
      image: "https://images.unsplash.com/photo-1627735483792-233bf632619b",
      imageAlt: "Fine Italian flour tipo 00 in burlap sack with wheat stalks on wooden surface in traditional mill setting",
      quality: "Tipo 00",
      certification: "Premium bug'doy",
      description: "Maxsus pitsa xamiri uchun mo\'ljallangan Tipo 00 un. Bu un xamirga mukammal elastiklik va yengil tekstura beradi."
    }]

  };

  const qualityStandards = [
  {
    icon: "ShieldCheck",
    title: "Halol sertifikatlangan",
    description: "Barcha mahsulotlar halol standartlariga javob beradi"
  },
  {
    icon: "Leaf",
    title: "Organik ingredientlar",
    description: "Mahalliy organik fermerlar bilan hamkorlik"
  },
  {
    icon: "Truck",
    title: "Har kuni yangi",
    description: "Ingredientlar har kuni yangi yetkazib olinadi"
  },
  {
    icon: "Award",
    title: "Sifat nazorati",
    description: "Har bir ingredient tekshiruvdan o\'tadi"
  }];


  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="Package" size={20} color="var(--color-primary)" />
            <span className="text-primary font-medium text-sm">Ingredientlar</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sifat - bizning ustuvorligimiz
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Biz faqat eng yaxshi mahalliy va import ingredientlarni tanlaymiz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {qualityStandards?.map((standard, index) =>
          <div key={index} className="bg-background border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={standard?.icon} size={32} color="var(--color-primary)" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{standard?.title}</h3>
              <p className="text-muted-foreground text-sm">{standard?.description}</p>
            </div>
          )}
        </div>

        <div className="bg-background rounded-2xl border border-border overflow-hidden">
          <div className="flex border-b border-border">
            <button
              onClick={() => setActiveTab('local')}
              className={`flex-1 px-6 py-4 font-semibold transition-all duration-300 ${
              activeTab === 'local' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-surface'}`
              }>

              <div className="flex items-center justify-center space-x-2">
                <Icon name="MapPin" size={20} />
                <span>Mahalliy ingredientlar</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('imported')}
              className={`flex-1 px-6 py-4 font-semibold transition-all duration-300 ${
              activeTab === 'imported' ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-surface'}`
              }>

              <div className="flex items-center justify-center space-x-2">
                <Icon name="Plane" size={20} />
                <span>Import ingredientlar</span>
              </div>
            </button>
          </div>

          <div className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              {ingredients?.[activeTab]?.map((ingredient, index) =>
              <div key={index} className="bg-surface rounded-xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                    src={ingredient?.image}
                    alt={ingredient?.imageAlt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />

                    <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {ingredient?.quality}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl font-bold text-foreground mb-2">
                      {ingredient?.name}
                    </h3>
                    <div className="flex items-center space-x-2 text-muted-foreground mb-4">
                      <Icon name="MapPin" size={16} />
                      <span className="text-sm">{ingredient?.source}</span>
                    </div>
                    {ingredient?.certification &&
                  <div className="flex items-center space-x-2 bg-success/10 text-success px-3 py-1 rounded-lg mb-4 inline-flex">
                        <Icon name="Award" size={16} />
                        <span className="text-sm font-medium">{ingredient?.certification}</span>
                      </div>
                  }
                    {ingredient?.season &&
                  <div className="flex items-center space-x-2 text-muted-foreground mb-4">
                        <Icon name="Calendar" size={16} />
                        <span className="text-sm">{ingredient?.season}</span>
                      </div>
                  }
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {ingredient?.description}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="font-display text-3xl font-bold text-foreground mb-4">
                Ingredientlar xaritasi
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                Bizning ingredientlarimiz O'zbekiston va Italiyaning eng yaxshi hududlaridan keladi. Har bir ingredient o'z kelib chiqish joyida tanilgan va sifat standartlariga javob beradi.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" className="flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground mb-1">Mahalliy hamkorlik</div>
                    <div className="text-sm text-muted-foreground">50+ mahalliy fermerlar bilan to'g'ridan-to'g'ri shartnomalar</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" className="flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground mb-1">Italyan sifati</div>
                    <div className="text-sm text-muted-foreground">Har hafta Italiyadan sertifikatlangan mahsulotlar</div>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Icon name="CheckCircle" size={20} color="var(--color-success)" className="flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground mb-1">Sifat nazorati</div>
                    <div className="text-sm text-muted-foreground">Har bir ingredient laboratoriya tekshiruvidan o'tadi</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Ingredient Sources Map"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=41.2995,69.2401&z=6&output=embed"
                className="rounded-xl" />

            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default IngredientSourcing;