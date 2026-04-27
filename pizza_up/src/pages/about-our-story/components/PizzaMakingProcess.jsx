import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const PizzaMakingProcess = () => {
  const [activeStep, setActiveStep] = useState(0);

  const processSteps = [
  {
    number: "01",
    title: "Xamir tayyorlash",
    duration: "72 soat",
    image: "https://images.unsplash.com/photo-1632657596787-422365768c22",
    imageAlt: "Professional chef hands kneading fresh pizza dough on floured marble counter in traditional Italian pizzeria kitchen with natural lighting",
    description: "Bizning xamirimiz 72 soat davomida tabiiy fermentatsiya jarayonidan o\'tadi. Bu uzoq jarayon xamirga nozik ta\'m va mukammal tekstura beradi.",
    details: [
    "Premium Italyan un (Tipo 00) ishlatiladi",
    "Tabiiy xamirturush va toza suv",
    "Nazorat ostida harorat va namlik",
    "Har 8 soatda xamir tekshiriladi"],

    icon: "Timer"
  },
  {
    number: "02",
    title: "Sous tayyorlash",
    duration: "6 soat",
    image: "https://images.unsplash.com/photo-1673877432125-857f4b7854f2",
    imageAlt: "Fresh red tomato sauce being stirred in large stainless steel pot with wooden spoon in professional restaurant kitchen",
    description: "Har kuni yangi pomidorlardan tayyorlangan sous. Italyan retsept bo'yicha, faqat tabiiy ingredientlar bilan.",
    details: [
    "Mahalliy organik pomidorlar",
    "Italyan zaytun moyi va rayhon",
    "Sekin pishirish jarayoni",
    "Hech qanday konservantlar yo\'q"],

    icon: "Flame"
  },
  {
    number: "03",
    title: "Ingredientlar tayyorlash",
    duration: "2 soat",
    image: "https://images.unsplash.com/photo-1589840700256-f78d6ed1ae21",
    imageAlt: "Fresh pizza toppings including sliced mozzarella cheese colorful bell peppers mushrooms and basil leaves arranged on wooden cutting board",
    description: "Barcha ingredientlar har kuni yangi tayyorlanadi. Pishloqlar to'g'ralanadi, sabzavotlar yuviladi va kesiladi.",
    details: [
    "Mozzarella qo\'lda to\'g\'ralanadi",
    "Sabzavotlar yangi kesiladi",
    "Go'sht mahsulotlari halol sertifikatlangan",
    "Har bir ingredient sifat nazoratidan o'tadi"],

    icon: "Scissors"
  },
  {
    number: "04",
    title: "Xamirni yoyish",
    duration: "5 daqiqa",
    image: "https://images.unsplash.com/photo-1655836605299-f2938bb8d912",
    imageAlt: "Skilled pizzaiolo stretching and tossing pizza dough in air with flour dust visible in traditional Italian pizzeria with brick oven background",
    description: "Xamir qo'lda, an'anaviy usulda yoyiladi. Har bir pitsa individual ravishda tayyorlanadi.",
    details: [
    "Faqat qo\'lda yoyish",
    "Mukammal qalinlik va shakl",
    "Havo pufakchalari saqlanadi",
    "Har bir pitsa noyob"],

    icon: "Hand"
  },
  {
    number: "05",
    title: "Ingredientlarni joylashtirish",
    duration: "3 daqiqa",
    image: "https://images.unsplash.com/photo-1641505396766-7e0f5e918874",
    imageAlt: "Chef carefully placing fresh ingredients on pizza base with tomato sauce in professional kitchen with organized topping stations",
    description: "Har bir ingredient ehtiyotkorlik bilan va to\'g\'ri tartibda joylashtiriladi. Bu ta\'m va ko\'rinishni ta\'minlaydi.",
    details: [
    "Sous bir tekis yoyiladi",
    "Pishloq optimal miqdorda",
    "Ingredientlar muvozanatli taqsimlanadi",
    "Estetik ko\'rinish ta\'minlanadi"],

    icon: "Layers"
  },
  {
    number: "06",
    title: "Pishirish",
    duration: "90 soniya",
    image: "https://images.unsplash.com/photo-1674806231135-a4faf56b6a2d",
    imageAlt: "Pizza baking in traditional wood-fired brick oven with flames visible and chef monitoring temperature with long wooden peel",
    description: "480°C haroratda, maxsus italyan pechida pishiriladi. Bu tez pishirish xamirning ichini yumshoq, tashqini esa xrustkor qiladi.",
    details: [
    "480°C harorat",
    "90 soniya pishirish vaqti",
    "Doimiy nazorat",
    "Mukammal xrustkorlik"],

    icon: "Flame"
  }];


  const traditions = [
  {
    icon: "Award",
    title: "Neapolitan an\'analari",
    description: "Biz Napoli shahrining 300 yillik pitsa tayyorlash an\'analariga amal qilamiz"
  },
  {
    icon: "Users",
    title: "Usta o\'qitish",
    description: "Har bir oshpaz Italiyada o'qitilgan va sertifikatlangan"
  },
  {
    icon: "Heart",
    title: "Mehr bilan tayyorlash",
    description: "Har bir pitsa - bu bizning mehrimiz va g\'amxo\'rligimiz"
  },
  {
    icon: "Sparkles",
    title: "Innovatsiya",
    description: "An\'anaviy usullar va zamonaviy texnologiyalar uyg\'unligi"
  }];


  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="ChefHat" size={20} color="var(--color-primary)" />
            <span className="text-primary font-medium text-sm">Jarayon</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Pitsa tayyorlash san'ati
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Har bir pitsa - bu an'ana, tajriba va innovatsiyaning uyg'unligi
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-1 space-y-4">
            {processSteps?.map((step, index) =>
            <button
              key={index}
              onClick={() => setActiveStep(index)}
              className={`w-full text-left p-6 rounded-xl border transition-all duration-300 ${
              activeStep === index ?
              'bg-primary text-primary-foreground border-primary shadow-lg' :
              'bg-surface border-border hover:border-primary/50'}`
              }>

                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                activeStep === index ? 'bg-primary-foreground/20' : 'bg-primary/10'}`
                }>
                    <Icon
                    name={step?.icon}
                    size={24}
                    color={activeStep === index ? 'currentColor' : 'var(--color-primary)'} />

                  </div>
                  <div className="flex-1">
                    <div className={`text-sm font-medium mb-1 ${
                  activeStep === index ? 'opacity-90' : 'text-muted-foreground'}`
                  }>
                      Qadam {step?.number}
                    </div>
                    <div className="font-semibold">{step?.title}</div>
                    <div className={`text-sm mt-1 ${
                  activeStep === index ? 'opacity-90' : 'text-muted-foreground'}`
                  }>
                      {step?.duration}
                    </div>
                  </div>
                </div>
              </button>
            )}
          </div>

          <div className="lg:col-span-2">
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={processSteps?.[activeStep]?.image}
                  alt={processSteps?.[activeStep]?.imageAlt}
                  className="w-full h-full object-cover" />

                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="text-5xl font-bold mb-2">{processSteps?.[activeStep]?.number}</div>
                  <h3 className="font-display text-3xl font-bold">{processSteps?.[activeStep]?.title}</h3>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex items-center space-x-2 text-primary mb-4">
                  <Icon name="Clock" size={20} />
                  <span className="font-semibold">{processSteps?.[activeStep]?.duration}</span>
                </div>
                
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  {processSteps?.[activeStep]?.description}
                </p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  {processSteps?.[activeStep]?.details?.map((detail, idx) =>
                  <div key={idx} className="flex items-start space-x-3">
                      <Icon name="CheckCircle" size={20} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{detail}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {traditions?.map((tradition, index) =>
          <div key={index} className="bg-surface border border-border rounded-xl p-6 text-center hover:shadow-lg transition-all duration-300">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name={tradition?.icon} size={32} color="var(--color-primary)" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">{tradition?.title}</h3>
              <p className="text-muted-foreground text-sm">{tradition?.description}</p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center">
          <Icon name="Video" size={48} color="var(--color-primary)" className="mx-auto mb-6" />
          <h3 className="font-display text-3xl font-bold text-foreground mb-4">
            Jarayonni jonli ko'ring
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Bizning oshpazlarimiz har kuni pitsa tayyorlash jarayonini ochiq ko'rsatadilar. Siz restoranlarimizga tashrif buyurib, o'z ko'zingiz bilan ko'rishingiz mumkin.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-background px-6 py-3 rounded-lg border border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Eye" size={20} color="var(--color-primary)" />
                <span className="font-medium text-foreground">Ochiq oshxona</span>
              </div>
            </div>
            <div className="bg-background px-6 py-3 rounded-lg border border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Camera" size={20} color="var(--color-primary)" />
                <span className="font-medium text-foreground">Jonli translyatsiya</span>
              </div>
            </div>
            <div className="bg-background px-6 py-3 rounded-lg border border-border">
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={20} color="var(--color-primary)" />
                <span className="font-medium text-foreground">Master-klasslar</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default PizzaMakingProcess;