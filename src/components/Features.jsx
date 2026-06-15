import { ShieldCheck, UserCheck, Zap, Heart, Search, Award } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Features() {
  const { t } = useTranslation();

  const features = [
    {
      icon: <UserCheck className="text-green-500" size={32} />,
      title: t('features.items.verified.title'),
      desc: t('features.items.verified.desc')
    },
    {
      icon: <ShieldCheck className="text-orange-500" size={32} />,
      title: t('features.items.security.title'),
      desc: t('features.items.security.desc')
    },
    {
      icon: <Zap className="text-yellow-500" size={32} />,
      title: t('features.items.speed.title'),
      desc: t('features.items.speed.desc')
    },
    {
      icon: <Heart className="text-orange-600" size={32} />,
      title: t('features.items.human.title'),
      desc: t('features.items.human.desc')
    },
    {
      icon: <Search className="text-green-600" size={32} />,
      title: t('features.items.transparency.title'),
      desc: t('features.items.transparency.desc')
    },
    {
      icon: <Award className="text-green-700" size={32} />,
      title: t('features.items.quality.title'),
      desc: t('features.items.quality.desc')
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <section className="section-padding bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold mb-4 text-slate-900"
          >
            {t('features.title')}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 max-w-2xl mx-auto text-lg"
          >
            {t('features.subtitle')}
          </motion.p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-8"
        >
          {features.map((f, i) => (
            <motion.div 
              key={i} 
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="card group hover:shadow-2xl transition-all duration-300 border-none"
            >
              <div className="mb-6 bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-colors duration-300 shadow-inner">
                {f.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">{f.title}</h3>
              <p className="text-slate-600 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

