import { MessageSquare, PhoneCall } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function CTA() {
  const { t } = useTranslation();

  return (
    <section className="section-padding bg-green-600 relative overflow-hidden">
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" 
      />
      <motion.div 
        animate={{ 
          scale: [1.2, 1, 1.2],
          rotate: [0, -90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity }}
        className="absolute bottom-0 left-0 w-96 h-96 bg-black/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" 
      />
      
      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="text-3xl md:text-6xl font-extrabold text-white mb-8 leading-tight"
        >
          {t('cta.title_part1')} <br /> 
          <span className="text-orange-300">{t('cta.title_part2')}</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/90 text-lg md:text-2xl mb-12 max-w-2xl mx-auto font-medium"
        >
          {t('cta.description')}
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://wa.me/237690000000" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600 text-white font-bold py-5 px-12 rounded-2xl flex items-center justify-center gap-3 shadow-2xl transition-all"
          >
            <MessageSquare size={28} />
            {t('cta.whatsapp')}
          </motion.a>
          
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="tel:+237690000000"
            className="w-full sm:w-auto bg-white hover:bg-slate-100 text-green-600 font-bold py-5 px-12 rounded-2xl flex items-center justify-center gap-3 shadow-2xl transition-all"
          >
            <PhoneCall size={28} />
            {t('cta.call')}
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

