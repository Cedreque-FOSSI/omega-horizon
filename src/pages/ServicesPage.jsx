import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTA from "../components/CTA";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";

export default function ServicesPage() {
  const { t } = useTranslation();

  const services = [
    {
      title: t('services_page.items.cleaning.title'),
      desc: t('services_page.items.cleaning.desc'),
      items: t('services_page.items.cleaning.points', { returnObjects: true }),
      color: "border-green-600",
      image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800"
    },
    {
      title: t('services_page.items.babysitting.title'),
      desc: t('services_page.items.babysitting.desc'),
      items: t('services_page.items.babysitting.points', { returnObjects: true }),
      color: "border-orange-500",
      image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?q=80&w=800"
    },
    {
      title: t('services_page.items.cooking.title'),
      desc: t('services_page.items.cooking.desc'),
      items: t('services_page.items.cooking.points', { returnObjects: true }),
      color: "border-orange-600",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800"
    },
    {
      title: t('services_page.items.support.title'),
      desc: t('services_page.items.support.desc'),
      items: t('services_page.items.support.points', { returnObjects: true }),
      color: "border-green-500",
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800"
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      <SEO 
        title={t('meta.services.title')} 
        description={t('meta.services.description')} 
        path="/services" 
      />
      <Navbar />
      
      <section className="bg-slate-50 py-24 px-6 relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto relative z-10"
        >
          <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight text-slate-900">
            {t('services_page.hero.title_part1')} <span className="text-green-600">{t('services_page.hero.title_part2')}</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {t('services_page.hero.subtitle')}
          </p>
        </motion.div>
      </section>

      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl border-t-8 ${s.color} p-10 shadow-xl hover:shadow-2xl transition-all border-x-0 border-b-0 min-h-[500px] flex flex-col justify-end`}
            >
              <img 
                src={s.image} 
                alt={s.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/70 to-transparent opacity-90" />

              <div className="relative z-10">
                <h3 className="text-3xl font-black mb-4 text-white">{s.title}</h3>
                <p className="text-slate-300 mb-8 font-medium italic">{s.desc}</p>
                <ul className="space-y-4 mb-10">
                  {Array.isArray(s.items) && s.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-white text-lg">
                      <CheckCircle2 className="text-orange-500 shrink-0" size={24} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/hire" className="inline-flex items-center gap-2 font-bold text-green-400 hover:text-green-300 hover:gap-4 transition-all">
                  {t('services_page.request_service')} <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>


      <div className="section-padding bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-5xl font-black mb-6 leading-tight">{t('services_page.custom_pack.title')}</h2>
            <p className="text-xl text-slate-400">{t('services_page.custom_pack.subtitle')}</p>
          </div>
          <Link to="/contact" className="btn-primary px-10 py-5 text-xl whitespace-nowrap shadow-xl shadow-blue-500/20">
            {t('services_page.custom_pack.button')}
          </Link>
        </div>
      </div>

      <CTA />
      <Footer />
    </main>
  );
}

