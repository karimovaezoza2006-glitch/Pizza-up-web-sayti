import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const ChefProfiles = () => {
  const chefs = [
  {
    id: 1,
    name: "Marco Rossi",
    title: "Bosh oshpaz va asoschisi",
    image: "https://images.unsplash.com/photo-1726298882745-f5010c72b107",
    imageAlt: "Italian head chef Marco Rossi in white chef uniform with traditional chef hat standing in professional kitchen with pizza oven in background",
    origin: "Napoli, Italiya",
    experience: "25 yil",
    specialty: "Klassik Neapolitan pitsa",
    story: "Napoli shahrida tug'ilgan Marco, 15 yoshidan boshlab oilaviy pitsariyada ishlagan. U Italiyaning eng yaxshi oshpazlik maktablarida ta'lim olgan va Evropaning ko'plab mashhur restoranlarida ishlagan. 2018 yilda O'zbekistonga kelganida, u mahalliy ta'mlar va madaniyatga ishonch hosil qildi va Pizza Up loyihasini boshladi.",
    achievements: [
    "Napoli Pitsa Assotsiatsiyasi sertifikati",
    "3 ta Michelin yulduzli restoranlarda tajriba",
    "O\'zbekistonda 50+ oshpazni o\'rgatgan"]

  },
  {
    id: 2,
    name: "Giuseppe Bianchi",
    title: "Xamir ustasi",
    image: "https://images.unsplash.com/photo-1564936281440-2c36f57db305",
    imageAlt: "Senior Italian chef Giuseppe Bianchi with gray beard in chef whites kneading pizza dough on marble counter in traditional pizzeria kitchen",
    origin: "Roma, Italiya",
    experience: "30 yil",
    specialty: "An\'anaviy xamir tayyorlash",
    story: "Giuseppe - uchinchi avlod pitsayolo (pitsa ustasi). Uning bobosi 1950-yillarda Romada birinchi pitsariyani ochgan. U xamir tayyorlashning sirlarini avloddan-avlodga o'tgan an'anaviy usullar bilan birlashtirib, Pizza Up uchun maxsus retsept yaratdi. Har bir xamir 72 soat davomida tabiiy fermentatsiya jarayonidan o'tadi.",
    achievements: [
    "Italiya Oshpazlik Akademiyasi a\'zosi",
    "Xamir tayyorlash bo\'yicha xalqaro mukofot",
    "10+ kitoblarda nashr etilgan retseptlar"]

  },
  {
    id: 3,
    name: "Sardor Alimov",
    title: "Mahalliy ta\'mlar bo\'yicha mutaxassis",
    image: "https://images.unsplash.com/photo-1621577690336-edfe0659bfda",
    imageAlt: "Young Uzbek chef Sardor Alimov in modern chef uniform smiling while preparing fusion pizza with local ingredients in contemporary kitchen",
    origin: "Toshkent, O'zbekiston",
    experience: "12 yil",
    specialty: "Fusion pitsalar",
    story: "Sardor - mahalliy oshpaz, u O'zbek va Italiya oshpazlik an'analarini birlashtirish bo'yicha mutaxassis. U Marco bilan birgalikda O'zbek ta'miga moslashtirilgan maxsus pitsalar yaratdi. Uning 'Samarqand' va 'Toshkent Fusion' pitsalari mijozlar orasida eng mashhur bo'ldi.",
    achievements: [
    "O\'zbekiston Oshpazlar Assotsiatsiyasi a\'zosi",
    "Fusion oshpazlik bo\'yicha milliy mukofot",
    "20+ yangi retsept yaratgan"]

  },
  {
    id: 4,
    name: "Antonio Ferrara",
    title: "Sous-chef",
    image: "https://images.unsplash.com/photo-1621577690336-edfe0659bfda",
    imageAlt: "Young Italian sous-chef Antonio Ferrara in black chef jacket carefully placing fresh mozzarella on pizza in modern restaurant kitchen",
    origin: "Milano, Italiya",
    experience: "15 yil",
    specialty: "Gourmet pitsalar",
    story: "Antonio Milano shahrining eng yaxshi restoranlarida ishlagan. U zamonaviy texnikalar va an\'anaviy usullarni birlashtirish bo\'yicha mutaxassis. Pizza Up da u premium ingredientlar bilan ishlaydi va har hafta yangi maxsus pitsalar yaratadi. Uning kreativligi va innovatsion yondashuvi brendni ajratib turadi.",
    achievements: [
    "Milano Oshpazlik Instituti bitiruvchisi",
    "Gourmet pitsa bo\'yicha xalqaro tanlov g\'olibi",
    "Italiya oshpazlik jurnallarida nashr etilgan"]

  }];


  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="ChefHat" size={20} color="var(--color-primary)" />
            <span className="text-primary font-medium text-sm">Bizning jamoa</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Usta oshpazlarimiz
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Har bir pitsa - bu tajriba, mehr va san'atning uyg'unligi
          </p>
        </div>

        <div className="space-y-16">
          {chefs?.map((chef, index) =>
          <div
            key={chef?.id}
            className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

              <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="relative rounded-2xl overflow-hidden shadow-xl group">
                  <Image
                  src={chef?.image}
                  alt={chef?.imageAlt}
                  className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-500" />

                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="MapPin" size={16} />
                      <span className="text-sm opacity-90">{chef?.origin}</span>
                    </div>
                    <h3 className="font-display text-3xl font-bold mb-1">{chef?.name}</h3>
                    <p className="text-lg opacity-90">{chef?.title}</p>
                  </div>
                </div>
              </div>

              <div className={`space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap gap-4">
                  <div className="flex items-center space-x-2 bg-surface px-4 py-2 rounded-lg border border-border">
                    <Icon name="Clock" size={20} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-foreground">{chef?.experience} tajriba</span>
                  </div>
                  <div className="flex items-center space-x-2 bg-surface px-4 py-2 rounded-lg border border-border">
                    <Icon name="Star" size={20} color="var(--color-primary)" />
                    <span className="text-sm font-medium text-foreground">{chef?.specialty}</span>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed text-lg">
                  {chef?.story}
                </p>

                <div className="bg-surface border border-border rounded-xl p-6">
                  <h4 className="font-semibold text-foreground text-lg mb-4 flex items-center space-x-2">
                    <Icon name="Award" size={20} color="var(--color-primary)" />
                    <span>Yutuqlar va sertifikatlar</span>
                  </h4>
                  <ul className="space-y-3">
                    {chef?.achievements?.map((achievement, idx) =>
                  <li key={idx} className="flex items-start space-x-3">
                        <Icon name="CheckCircle" size={20} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{achievement}</span>
                      </li>
                  )}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="mt-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl p-8 lg:p-12 text-center">
          <Icon name="Users" size={48} color="var(--color-primary)" className="mx-auto mb-6" />
          <h3 className="font-display text-3xl font-bold text-foreground mb-4">
            200+ professional xodimlar
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Bizning jamoamiz - bu nafaqat oshpazlar, balki har bir mijozga eng yaxshi xizmat ko'rsatishga bag'ishlangan professional mutaxassislar. Har bir a'zo o'z sohasida malakali va mijozlar mamnunligini birinchi o'ringa qo'yadi.
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">45+</div>
              <div className="text-sm text-muted-foreground">Oshpazlar</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">80+</div>
              <div className="text-sm text-muted-foreground">Yetkazuvchilar</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">75+</div>
              <div className="text-sm text-muted-foreground">Xizmat xodimlari</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default ChefProfiles;