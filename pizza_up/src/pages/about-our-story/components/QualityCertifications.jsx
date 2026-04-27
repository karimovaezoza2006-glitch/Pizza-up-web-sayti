import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const QualityCertifications = () => {
  const certifications = [
  {
    name: "Halol sertifikati",
    issuer: "O'zbekiston Musulmonlar Idorasi",
    year: "2018",
    icon: "ShieldCheck",
    description: "Barcha mahsulotlarimiz halol standartlariga javob beradi",
    color: "success"
  },
  {
    name: "ISO 22000",
    issuer: "Xalqaro standartlashtirish tashkiloti",
    year: "2019",
    icon: "Award",
    description: "Oziq-ovqat xavfsizligi boshqaruv tizimi",
    color: "primary"
  },
  {
    name: "HACCP",
    issuer: "Xavf tahlili va kritik nazorat nuqtalari",
    year: "2019",
    icon: "ShieldCheck",
    description: "Oziq-ovqat xavfsizligi nazorat tizimi",
    color: "primary"
  },
  {
    name: "Organik sertifikat",
    issuer: "O\'zbekiston Ekologiya Agentligi",
    year: "2020",
    icon: "Leaf",
    description: "Mahalliy organik ingredientlar uchun",
    color: "success"
  },
  {
    name: "Italyan sifat belgisi",
    issuer: "Italiya Savdo Palatasi",
    year: "2021",
    icon: "Award",
    description: "Italyan retseptlar va usullar sertifikati",
    color: "primary"
  },
  {
    name: "Eng yaxshi restoran",
    issuer: "O\'zbekiston Restoran Assotsiatsiyasi",
    year: "2022",
    icon: "Trophy",
    description: "Yilning eng yaxshi pitsa restorani",
    color: "accent"
  }];


  const safetyStandards = [
  {
    title: "Xodimlar salomatligi",
    items: [
    "Har oylik tibbiy ko\'riklar",
    "Gigiyena bo\'yicha o\'qitish",
    "Shaxsiy himoya vositalari",
    "Salomatlik sertifikatlari"],

    icon: "HeartPulse"
  },
  {
    title: "Oshxona gigiyenasi",
    items: [
    "Kunlik tozalash va dezinfeksiya",
    "Harorat nazorati",
    "Alohida ish joylari",
    "Zamonaviy ventilyatsiya"],

    icon: "Sparkles"
  },
  {
    title: "Mahsulot nazorati",
    items: [
    "Ingredientlar tekshiruvi",
    "Yaroqlilik muddati nazorati",
    "Saqlash sharoitlari",
    "Laboratoriya testlari"],

    icon: "ClipboardCheck"
  },
  {
    title: "Yetkazib berish xavfsizligi",
    items: [
    "Maxsus termoqoplar",
    "Harorat nazorati",
    "Toza transport vositalari",
    "Kontaktsiz yetkazish"],

    icon: "Truck"
  }];


  const sustainabilityPractices = [
  {
    icon: "Recycle",
    title: "Qayta ishlash dasturi",
    description: "Barcha qadoqlash materiallari qayta ishlanadi",
    impact: "85% chiqindilar kamaytirildi"
  },
  {
    icon: "Droplet",
    title: "Suv tejash",
    description: "Zamonaviy suv tejash tizimlari",
    impact: "40% suv iste\'moli kamaydi"
  },
  {
    icon: "Zap",
    title: "Energiya samaradorligi",
    description: "Quyosh panellari va LED yoritish",
    impact: "50% energiya tejaldi"
  },
  {
    icon: "Heart",
    title: "Mahalliy hamkorlik",
    description: "50+ mahalliy fermerlarni qo'llab-quvvatlash",
    impact: "100+ ish o'rinlari yaratildi"
  }];


  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="Award" size={20} color="var(--color-primary)" />
            <span className="text-primary font-medium text-sm">Sifat va xavfsizlik</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Sertifikatlar va standartlar
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Biz xalqaro va milliy sifat standartlariga amal qilamiz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {certifications?.map((cert, index) =>
          <div key={index} className="bg-surface rounded-xl p-6 border border-border hover:shadow-lg transition-all duration-300">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 rounded-lg flex items-center justify-center ${
              cert?.color === 'success' ? 'bg-success/10' :
              cert?.color === 'accent' ? 'bg-accent/10' : 'bg-primary/10'}`
              }>
                  <Icon
                  name={cert?.icon}
                  size={28}
                  color={
                  cert?.color === 'success' ? 'var(--color-success)' :
                  cert?.color === 'accent' ? 'var(--color-accent)' : 'var(--color-primary)'
                  } />

                </div>
                <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {cert?.year}
                </span>
              </div>
              <h3 className="font-semibold text-foreground text-xl mb-2">{cert?.name}</h3>
              <p className="text-sm text-muted-foreground mb-3">{cert?.issuer}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">{cert?.description}</p>
            </div>
          )}
        </div>

        <div className="bg-surface rounded-2xl border border-border p-8 lg:p-12 mb-20">
          <h3 className="font-display text-3xl font-bold text-foreground text-center mb-12">
            Xavfsizlik standartlari
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {safetyStandards?.map((standard, index) =>
            <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={standard?.icon} size={32} color="var(--color-primary)" />
                </div>
                <h4 className="font-semibold text-foreground text-lg mb-4">{standard?.title}</h4>
                <ul className="space-y-2 text-left">
                  {standard?.items?.map((item, idx) =>
                <li key={idx} className="flex items-start space-x-2">
                      <Icon name="CheckCircle" size={16} color="var(--color-success)" className="flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </li>
                )}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="bg-gradient-to-br from-success/10 to-primary/10 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-12">
            <h3 className="font-display text-3xl font-bold text-foreground mb-4">
              Barqaror rivojlanish
            </h3>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Biz atrof-muhitni muhofaza qilish va mahalliy jamiyatni qo'llab-quvvatlashga sodiqmiz
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {sustainabilityPractices?.map((practice, index) =>
            <div key={index} className="bg-background rounded-xl p-6 border border-border text-center hover:shadow-lg transition-all duration-300">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name={practice?.icon} size={32} color="var(--color-success)" />
                </div>
                <h4 className="font-semibold text-foreground text-lg mb-2">{practice?.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{practice?.description}</p>
                <div className="bg-success/10 text-success px-3 py-1 rounded-full text-xs font-semibold inline-block">
                  {practice?.impact}
                </div>
              </div>
            )}
          </div>

          <div className="bg-background rounded-xl p-8 border border-border">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h4 className="font-display text-2xl font-bold text-foreground mb-4">
                  Jamiyat qo'llab-quvvatlash dasturi
                </h4>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Biz mahalliy jamiyatni qo'llab-quvvatlashga katta e'tibor beramiz. Har yili biz xayriya tadbirlarida ishtirok etamiz, bolalar uylariga yordam beramiz va mahalliy fermerlarni qo'llab-quvvatlaymiz.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Icon name="Heart" size={20} color="var(--color-error)" />
                    <span className="text-foreground font-medium">Har oyda xayriya pitsalari</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Icon name="GraduationCap" size={20} color="var(--color-primary)" />
                    <span className="text-foreground font-medium">Yoshlar uchun o'quv dasturlari</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Icon name="Users" size={20} color="var(--color-success)" />
                    <span className="text-foreground font-medium">Mahalliy tadbirlarni homiylik qilish</span>
                  </div>
                </div>
              </div>
              <div className="relative h-80 rounded-xl overflow-hidden">
                <Image
                  src="https://img.rocket.new/generatedImages/rocket_gen_img_1428821d4-1763666465228.png"
                  alt="Pizza Up team members distributing free pizzas to local community children at charity event with smiling faces and traditional Uzbek decorations"
                  className="w-full h-full object-cover" />

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default QualityCertifications;