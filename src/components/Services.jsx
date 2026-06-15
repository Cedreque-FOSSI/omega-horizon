import { Home, Baby, Utensils, Accessibility, SprayCan, Key, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { t } = useTranslation();

  const services = [
    {
      icon: <SprayCan className="text-white" />,
      title: t('services.items.cleaning.title'),
      desc: t('services.items.cleaning.desc'),
      image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?q=80&w=800"
    },
    {
      icon: <Baby className="text-white" />,
      title: t('services.items.babysitting.title'),
      desc: t('services.items.babysitting.desc'),
      image: "https://images.unsplash.com/photo-1531983412531-1f49a365ffed?q=80&w=800"
    },
    {
      icon: <Utensils className="text-white" />,
      title: t('services.items.cooking.title'),
      desc: t('services.items.cooking.desc'),
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800"
    },
    {
      icon: <Accessibility className="text-white" />,
      title: t('services.items.seniors.title'),
      desc: t('services.items.seniors.desc'),
      image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800"
    },
    {
      icon: <Home className="text-white" />,
      title: t('services.items.guarding.title'),
      desc: t('services.items.guarding.desc'),
      image: "https://images.unsplash.com/photo-1521791136064-7986c2923216?q=80&w=800"
    },
    {
      icon: <Key className="text-white" />,
      title: t('services.items.concierge.title'),
      desc: t('services.items.concierge.desc'),
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800"
    }
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-2/3"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900">{t('services.title')}</h2>
            <p className="text-slate-600 text-lg">
              {t('services.subtitle')}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link to="/services" className="text-green-600 font-bold flex items-center gap-2 group whitespace-nowrap text-lg">
              {t('services.see_all')}
              <span className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">
                <ArrowRight size={20} />
              </span>
            </Link>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="group relative overflow-hidden rounded-3xl min-h-[350px] flex flex-col justify-end p-8 transition-all duration-500 hover:shadow-2xl"
            >
              <img 
                src={s.image} 
                alt={s.title} 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/60 to-transparent opacity-80" />
              
              <div className="relative z-10">
                <div className="mb-4 p-3 bg-green-600/20 backdrop-blur-md w-fit rounded-2xl border border-white/20">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-bold mb-2 text-white">{s.title}</h3>
                <p className="text-slate-200 mb-6 leading-relaxed text-sm">{s.desc}</p>
                <Link to="/hire" className="text-sm font-bold text-orange-400 group-hover:text-orange-300 transition-colors flex items-center gap-2">
                  {t('services.discover')} <ArrowRight size={14} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

