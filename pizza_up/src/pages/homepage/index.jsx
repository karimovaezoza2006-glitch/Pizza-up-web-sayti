import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Footer from '../../components/ui/Footer';
import HeroSection from './components/HeroSection';
import QuickOrderSection from './components/QuickOrderSection';
import FeaturedSpecialties from './components/FeaturedSpecialties';
import CulturalCelebrations from './components/CulturalCelebrations';
import CustomerTestimonials from './components/CustomerTestimonials';
import TrustSignals from './components/TrustSignals';

const Homepage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>Pizza Up - Italyan Ta'mi, O'zbek Qalbi | Premium Pizza Yetkazib Berish</title>
        <meta 
          name="description" 
          content="Toshkentdagi eng yaxshi pizza yetkazib berish xizmati. 100% halal, premium ingredientlar, 30 daqiqada yetkazish. O'zbek oilalari uchun maxsus to'plamlar va madaniy bayram menyulari." 
        />
        <meta name="keywords" content="pizza, yetkazib berish, Toshkent, halal, italyan, o'zbek, oilaviy, bayram" />
        <meta property="og:title" content="Pizza Up - Premium Pizza Yetkazib Berish" />
        <meta property="og:description" content="Italyan ta'mi va O'zbek qalbi bilan tayyorlangan eng mazali pizzalar" />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          <HeroSection />
          <QuickOrderSection />
          <FeaturedSpecialties />
          <CulturalCelebrations />
          <CustomerTestimonials />
          <TrustSignals />
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Homepage;