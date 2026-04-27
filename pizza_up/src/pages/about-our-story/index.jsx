import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
import FounderStory from './components/FounderStory';
import ChefProfiles from './components/ChefProfiles';
import IngredientSourcing from './components/IngredientSourcing';
import PizzaMakingProcess from './components/PizzaMakingProcess';
import CulturalFusion from './components/CulturalFusion';
import QualityCertifications from './components/QualityCertifications';

const AboutOurStory = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Bizning hikoyamiz - Pizza Up | Italiya san'ati va O'zbek mehmondo'stligi</title>
        <meta 
          name="description" 
          content="Pizza Up - bu ikki buyuk madaniyatning birlashishi. Italiya oshpazlik san'ati va O'zbek mehmondo'stlik an'analari. Bizning hikoyamiz, oshpazlarimiz va sifat standartlarimiz haqida bilib oling." 
        />
        <meta name="keywords" content="Pizza Up hikoyasi, italyan pitsa O'zbekistonda, halol pitsa, oshpazlar, sifat standartlari, madaniy uyg'unlik" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <HeroSection />
          <FounderStory />
          <ChefProfiles />
          <IngredientSourcing />
          <PizzaMakingProcess />
          <CulturalFusion />
          <QualityCertifications />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default AboutOurStory;