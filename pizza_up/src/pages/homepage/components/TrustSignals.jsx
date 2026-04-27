import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const certifications = [
  {
    id: 1,
    icon: "ShieldCheck",
    title: "Halal Sertifikati",
    description: "O'zbekiston Musulmonlar Idorasi tomonidan tasdiqlangan",
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_1fe5f9586-1763666460266.png",
    badgeAlt: "Official halal certification badge with green Islamic crescent symbol and Arabic calligraphy on white background"
  },
  {
    id: 2,
    icon: "Award",
    title: "ISO 22000",
    description: "Xalqaro oziq-ovqat xavfsizligi standarti",
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_16916f79a-1763666461887.png",
    badgeAlt: "ISO 22000 international food safety certification badge with blue and white official seal and quality marks"
  },
  {
    id: 3,
    icon: "Leaf",
    title: "Organic Ingredients",
    description: "Tabiiy va organik mahsulotlar",
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_1f07d24d5-1763666461351.png",
    badgeAlt: "Organic certification badge with green leaf symbol and natural product quality assurance marks"
  },
  {
    id: 4,
    icon: "Building",
    title: "Mahalliy Biznes",
    description: "O\'zbekistonda ro\'yxatdan o\'tgan va ishlaydigan",
    badge: "https://img.rocket.new/generatedImages/rocket_gen_img_183ecf062-1763666462879.png",
    badgeAlt: "Local business certification badge with Uzbekistan flag colors and official government registration seal"
  }];


  const partners = [
  { name: "Toshkent Hokimligi", logo: "Building2" },
  { name: "O'zbekiston Savdo Palatasi", logo: "Briefcase" },
  { name: "Halal Sertifikatsiya", logo: "ShieldCheck" },
  { name: "Oziq-ovqat Xavfsizligi", logo: "Award" }];


  const deliveryStats = [
  {
    icon: "Clock",
    value: "25 min",
    label: "O\'rtacha Yetkazish",
    color: "text-primary"
  },
  {
    icon: "TrendingUp",
    value: "98%",
    label: "O\'z Vaqtida",
    color: "text-success"
  },
  {
    icon: "Users",
    value: "50K+",
    label: "Faol Mijozlar",
    color: "text-accent"
  },
  {
    icon: "MessageCircle",
    value: "24/7",
    label: "Qo\'llab-quvvatlash",
    color: "text-warning"
  }];


  return (
    <section className="py-16 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-4 py-2 rounded-full mb-4">
            <Icon name="ShieldCheck" size={18} />
            <span className="text-sm font-medium">Ishonch va Sifat</span>
          </div>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">
            Sizning Ishonchingiz - Bizning Mas'uliyatimiz
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Barcha xalqaro va mahalliy standartlarga mos kelamiz
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {certifications?.map((cert) =>
          <div
            key={cert?.id}
            className="bg-card rounded-2xl p-6 shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-1">

              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-success/10 rounded-2xl flex items-center justify-center">
                  <Icon name={cert?.icon} size={40} color="var(--color-success)" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {cert?.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {cert?.description}
                  </p>
                </div>
                <div className="w-16 h-16 rounded-lg overflow-hidden border-2 border-success/20">
                  <Image
                  src={cert?.badge}
                  alt={cert?.badgeAlt}
                  className="w-full h-full object-cover" />

                </div>
              </div>
            </div>
          )}
        </div>

        <div className="bg-card rounded-3xl p-8 lg:p-12 shadow-xl border border-border mb-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="font-display text-3xl font-bold text-foreground">
                Ishonchli Hamkorlar
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Biz O'zbekistonning yetakchi tashkilotlari va davlat organlari bilan hamkorlik qilamiz. Bizning faoliyatimiz barcha qonuniy talablarga to'liq mos keladi.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {partners?.map((partner, index) =>
                <div
                  key={index}
                  className="flex items-center space-x-3 p-4 bg-surface rounded-xl border border-border">

                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon name={partner?.logo} size={20} color="var(--color-primary)" />
                    </div>
                    <span className="text-sm font-medium text-foreground">{partner?.name}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-2xl font-bold text-foreground mb-6">
                Yetkazib Berish Statistikasi
              </h3>
              {deliveryStats?.map((stat, index) =>
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-surface rounded-xl border border-border hover:shadow-md transition-shadow">

                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 ${stat?.color} bg-opacity-10 rounded-xl flex items-center justify-center`}>
                      <Icon name={stat?.icon} size={24} className={stat?.color} />
                    </div>
                    <span className="text-foreground font-medium">{stat?.label}</span>
                  </div>
                  <div className={`text-2xl font-bold ${stat?.color}`}>
                    {stat?.value}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 lg:p-12 text-center text-white shadow-2xl">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
              <Icon name="Award" size={18} />
              <span className="text-sm font-medium">Kafolat</span>
            </div>
            <h3 className="font-display text-3xl lg:text-4xl font-bold">
              100% Sifat Kafolati
            </h3>
            <p className="text-white/90 text-lg leading-relaxed">
              Agar pizzamiz sizning kutganingizdan yomon bo'lsa, biz uni bepul almashtramiz yoki pulni qaytaramiz. Sizning mamnunligingiz - bizning maqsadimiz!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                <Icon name="Phone" size={20} />
                <span className="font-semibold">+998 71 123 4567</span>
              </div>
              <div className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-xl">
                <Icon name="Mail" size={20} />
                <span className="font-semibold">hello@pizzaup.uz</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default TrustSignals;