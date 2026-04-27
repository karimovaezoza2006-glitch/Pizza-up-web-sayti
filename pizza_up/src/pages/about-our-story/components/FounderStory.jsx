import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const FounderStory = () => {
  const founderData = {
    name: "Marco Rossi va Aziz Karimov",
    title: "Asoschiler",
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_139f2d742-1763294039552.png",
    imageAlt: "Two business partners shaking hands in modern restaurant setting, one Italian chef in white uniform and one Uzbek businessman in traditional chapan",
    story: `2018 yilda, italiyalik oshpaz Marco Rossi Toshkentga tashrif buyurganida, u O'zbek mehmondo'stligidan hayratda qoldi. Mahalliy tadbirkor Aziz Karimov bilan tanishib, ular umumiy orzuni kashf etdilar: O'zbekistonga haqiqiy italyan pitsasini olib kelish, lekin mahalliy ta'mlar va madaniy qadriyatlarni hurmat qilgan holda.\n\nBir yil davomida ular retseptlarni sinab ko'rishdi, mahalliy ingredientlarni topishdi va O'zbek oilalarining ehtiyojlarini o'rganishdi. Natijada Pizza Up tug'ildi - bu faqat restoran emas, balki ikki madaniyatning go'zal uyg'unligi.\n\nBugungi kunda biz 15 ta filialda 200 dan ortiq xodimlar bilan ishlaymiz va har kuni minglab oilalarga sifatli pitsa yetkazib beramiz. Bizning muvaffaqiyatimiz oddiy: sifat, hurmat va mehr-muhabbat.`
  };

  const milestones = [
  {
    year: "2018",
    title: "Boshlanish",
    description: "Birinchi restoran Toshkent markazida ochildi",
    icon: "Rocket"
  },
  {
    year: "2019",
    title: "Kengayish",
    description: "5 ta yangi filial va yetkazib berish xizmati",
    icon: "TrendingUp"
  },
  {
    year: "2021",
    title: "Tan olinish",
    description: "O\'zbekistonning eng yaxshi pitsa brendi mukofoti",
    icon: "Award"
  },
  {
    year: "2023",
    title: "Innovatsiya",
    description: "Mobil ilova va real-time tracking tizimi",
    icon: "Smartphone"
  }];


  return (
    <section className="py-20 bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-4">
            <Icon name="BookOpen" size={20} color="var(--color-primary)" />
            <span className="text-primary font-medium text-sm">Bizning hikoyamiz</span>
          </div>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Orzudan haqiqatgacha
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ikki madaniyat, bir maqsad: har bir oilaga eng yaxshi pitsani yetkazish
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-xl">
              <Image
                src={founderData?.image}
                alt={founderData?.imageAlt}
                className="w-full h-[600px] object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="font-display text-3xl font-bold mb-2">{founderData?.name}</h3>
                <p className="text-lg opacity-90">{founderData?.title}</p>
              </div>
            </div>
            
            <div className="absolute -top-6 -right-6 bg-accent text-accent-foreground p-4 rounded-xl shadow-xl">
              <Icon name="Quote" size={40} />
            </div>
          </div>

          <div className="space-y-6">
            {founderData?.story?.split('\n\n')?.map((paragraph, index) =>
            <p key={index} className="text-muted-foreground leading-relaxed text-lg">
                {paragraph}
              </p>
            )}
            
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-6 mt-8">
              <div className="flex items-start space-x-4">
                <Icon name="Heart" size={32} color="var(--color-primary)" className="flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-foreground text-lg mb-2">Bizning missiyamiz</h4>
                  <p className="text-muted-foreground">
                    Har bir O'zbek oilasiga italyan pitsasining haqiqiy ta'mini yetkazish, mahalliy madaniyat va qadriyatlarni hurmat qilgan holda. Biz faqat ovqat tayyorlamaymiz - biz xotiralar yaratamiz.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones?.map((milestone, index) =>
          <div key={index} className="bg-background border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Icon name={milestone?.icon} size={24} color="var(--color-primary)" />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{milestone?.year}</div>
              <h4 className="font-semibold text-foreground text-lg mb-2">{milestone?.title}</h4>
              <p className="text-muted-foreground text-sm">{milestone?.description}</p>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default FounderStory;