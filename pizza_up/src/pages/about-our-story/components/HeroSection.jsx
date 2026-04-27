import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full">
              <Icon name="Heart" size={20} color="var(--color-primary)" />
              <span className="text-primary font-medium text-sm">Bizning hikoyamiz</span>
            </div>
            
            <h1 className="font-display text-4xl lg:text-6xl font-bold text-foreground leading-tight">
              Italiya san'ati va O'zbek mehmondo'stligi
            </h1>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Pizza Up - bu faqat pitsa yetkazib berish xizmati emas. Bu ikki buyuk madaniyatning birlashishi: Italiya oshpazlik san'ati va O'zbek mehmondo'stlik an'analari. Biz har bir pitsani oilaviy bayram kabi tayyorlaymiz.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-3 bg-surface px-6 py-3 rounded-lg border border-border">
                <Icon name="Award" size={24} color="var(--color-primary)" />
                <div>
                  <div className="font-semibold text-foreground">5+ yil</div>
                  <div className="text-sm text-muted-foreground">Tajriba</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 bg-surface px-6 py-3 rounded-lg border border-border">
                <Icon name="Users" size={24} color="var(--color-primary)" />
                <div>
                  <div className="font-semibold text-foreground">50,000+</div>
                  <div className="text-sm text-muted-foreground">Baxtli mijozlar</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 bg-surface px-6 py-3 rounded-lg border border-border">
                <Icon name="Star" size={24} color="var(--color-primary)" />
                <div>
                  <div className="font-semibold text-foreground">4.9/5</div>
                  <div className="text-sm text-muted-foreground">Reyting</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1558138674-267cac94c292"
                alt="Professional Italian chef in white uniform tossing fresh pizza dough in modern restaurant kitchen with warm lighting"
                className="w-full h-[500px] object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-display text-2xl font-bold mb-2">Har bir pitsa - san'at asari</p>
                <p className="text-sm opacity-90">An'anaviy usullar va zamonaviy texnologiyalar</p>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
              <div className="flex items-center space-x-3">
                <Icon name="CheckCircle" size={32} />
                <div>
                  <div className="font-bold text-2xl">100%</div>
                  <div className="text-sm opacity-90">Halol sertifikatlangan</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;