import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Services from "../components/Services";
import CTA from "../components/CTA";
import Footer from "../components/Footer";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";

export default function Home() {
  const { t } = useTranslation();
  
  return (
    <main className="min-h-screen">
      <SEO 
        title={t('meta.home.title')} 
        description={t('meta.home.description')} 
        path="/" 
      />
      <Navbar />
      <Hero />
      <Features />
      <div className="section-padding bg-slate-900 text-white text-center">
        <h2 className="text-3xl font-bold mb-6 text-green-400">{t('home.hero_ready')}</h2>
        <p className="text-slate-400 max-w-xl mx-auto mb-10 italic">
          {t('home.hero_quote')}
        </p>
      </div>
      <Services />
      <CTA />
      <Footer />
    </main>
  );
}
