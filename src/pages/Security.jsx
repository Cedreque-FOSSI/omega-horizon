import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ShieldCheck, UserCheck, Scale, FileCheck, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import SEO from "../components/SEO";

export default function Security() {
  const { t } = useTranslation();

  const points = [
    {
      icon: <UserCheck size={40} />,
      title: t('security_page.points.identity.title'),
      desc: t('security_page.points.identity.desc'),
      color: "bg-green-600"
    },
    {
      icon: <FileCheck size={40} />,
      title: t('security_page.points.contract.title'),
      desc: t('security_page.points.contract.desc'),
      color: "bg-orange-500"
    },
    {
      icon: <Scale size={40} />,
      title: t('security_page.points.mediation.title'),
      desc: t('security_page.points.mediation.desc'),
      color: "bg-green-700"
    },
    {
      icon: <ShieldCheck size={40} />,
      title: t('security_page.points.payment.title'),
      desc: t('security_page.points.payment.desc'),
      color: "bg-orange-600"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <SEO 
        title={t('meta.security.title')} 
        description={t('meta.security.description')} 
        path="/security" 
      />
      <Navbar />
      
      <section className="bg-slate-900 text-white py-24 px-6 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1557597774-9d2739f828fd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-blue-400 font-bold text-sm mb-6">
            <ShieldAlert size={18} />
            <span>{t('security_page.hero.badge')}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            {t('security_page.hero.title_part1')} <span className="text-blue-500">{t('security_page.hero.title_part2')}</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
            {t('security_page.hero.subtitle')}
          </p>
        </motion.div>
      </section>

      <section className="section-padding max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {points.map((p, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="card flex flex-col lg:flex-row gap-8 items-start p-10 border-none shadow-xl hover:shadow-2xl transition-all"
            >
              <div className={`${p.color} text-white p-6 rounded-3xl shrink-0 shadow-lg`}>
                {p.icon}
              </div>
              <div>
                <h3 className="text-2xl font-black mb-4 text-slate-900">{p.title}</h3>
                <p className="text-slate-600 leading-relaxed text-lg">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-white py-24 px-6 border-y border-slate-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-12 text-slate-900">{t('security_page.difference_title')}</h2>
          <div className="grid sm:grid-cols-3 gap-12">
            {[
              { val: t('security_page.stats.audited.val'), label: t('security_page.stats.audited.label') },
              { val: t('security_page.stats.support.val'), label: t('security_page.stats.support.label') },
              { val: t('security_page.stats.incidents.val'), label: t('security_page.stats.incidents.label') }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-4xl font-black text-blue-600 mb-2">{stat.val}</div>
                <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

