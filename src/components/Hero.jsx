import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="bg-slate-900 text-white relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Professionnelle Camerounaise" 
          className="w-full h-full object-cover opacity-40 object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-slate-900/40" />
      </div>

      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1] 
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 right-0 w-96 h-96 bg-green-500 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.15, 0.1] 
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl" 
        />
      </div>

      <div className="max-w-7xl mx-auto section-padding relative z-10 flex flex-col md:flex-row items-center gap-12 min-h-[85vh] justify-center">
        <div className="md:w-3/5 text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-green-400 font-semibold text-sm mb-6"
          >
            <CheckCircle2 size={18} />
            <span>{t('hero.badge')}</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-7xl font-extrabold mb-6 leading-tight"
          >
            {t('hero.title_part1')} <br />
            <span className="text-green-500 italic">{t('hero.title_part2')}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl"
          >
            {t('hero.description')}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
          >
            <Link to="/hire" className="btn-primary flex items-center justify-center gap-2 group px-8 py-4">
              {t('hero.find_worker')}
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/worker" className="bg-orange-600 hover:bg-orange-700 text-white font-semibold py-4 px-8 rounded-xl transition-all text-center">
              {t('hero.become_worker')}
            </Link>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.8 }}
            className="mt-12 flex flex-wrap justify-center md:justify-start gap-8"
          >
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl text-green-400">500+</span>
              <span className="text-sm">{t('hero.stats_workers')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-2xl text-orange-400">1k+</span>
              <span className="text-sm">{t('hero.stats_households')}</span>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
          className="md:w-2/5 relative hidden md:block"
        >
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl hover:rotate-0 transition-transform duration-500 border border-white/10 bg-slate-800/50 backdrop-blur-sm">
             <div className="aspect-[4/5] flex items-center justify-center p-12 relative">
               <div className="text-center">
                 <motion.div 
                   animate={{ 
                     y: [0, -10, 0],
                   }}
                   transition={{ duration: 4, repeat: Infinity }}
                   className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6"
                 >
                   <ShieldCheck size={48} className="text-green-500" />
                 </motion.div>
                 <p className="text-white text-xl font-bold mb-1">OMEGA HORIZON</p>
                 <p className="text-slate-400 italic">{t('hero.protection')}</p>
               </div>
               
               {/* Decorative cards inside hero image area */}
               <motion.div 
                 animate={{ x: [0, 10, 0] }}
                 transition={{ duration: 5, repeat: Infinity }}
                 className="absolute top-10 -left-10 bg-white p-4 rounded-xl shadow-xl text-slate-900 text-xs font-bold"
               >
                 ✨ {t('hero.verified_profiles')}
               </motion.div>
               <motion.div 
                 animate={{ x: [0, -10, 0] }}
                 transition={{ duration: 6, repeat: Infinity }}
                 className="absolute bottom-20 -right-10 bg-orange-600 p-4 rounded-xl shadow-xl text-white text-xs font-bold"
               >
                 🛡️ {t('hero.secure_contract')}
               </motion.div>
             </div>
          </div>
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-500/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}

