import { Menu, X, Languages } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import logo from "../assets/Omega Horizon Company LTD logo.jpeg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'fr' ? 'en' : 'fr';
    i18n.changeLanguage(newLang);
  };

  const navLinks = [
    { name: t('nav.home'), path: "/" },
    { name: t('nav.services'), path: "/services" },
    { name: t('nav.hire'), path: "/hire" },
    { name: t('nav.worker'), path: "/worker" },
    { name: t('nav.security'), path: "/security" },
    { name: t('nav.contact'), path: "/contact" },
  ];

  return (
    <nav className="bg-white sticky top-0 z-50 shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative w-12 h-12 overflow-hidden rounded-xl shadow-lg border border-slate-100"
            >
              <img 
                src={logo} 
                alt="Omega Horizon Logo" 
                className="w-full h-full object-cover"
              />
            </motion.div>
            <span className="text-2xl font-black tracking-tighter text-slate-900">
              OMEGA<span className="text-green-600">HORIZON</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-slate-600 hover:text-green-600 font-bold px-4 py-2 rounded-xl transition-all hover:bg-green-50"
              >
                {link.name}
              </Link>
            ))}
            
            <button
              onClick={toggleLanguage}
              className="ml-2 p-2 text-slate-600 hover:text-green-600 hover:bg-green-50 rounded-xl transition-all flex items-center gap-1 font-bold"
              title={i18n.language === 'fr' ? 'English' : 'Français'}
            >
              <Languages size={20} />
              <span className="uppercase text-xs">{i18n.language.split('-')[0]}</span>
            </button>

            <Link to="/hire" className="ml-4 btn-primary !py-2.5 !px-5 text-sm shadow-lg shadow-green-200">
              {t('nav.cta')}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="p-2 text-slate-600 hover:text-green-600 transition-colors"
            >
              <Languages size={24} />
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="p-2 text-slate-600 hover:text-green-600 transition-colors"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="p-4 space-y-2">
              {navLinks.map((link) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className="block py-4 px-6 text-slate-700 font-bold hover:bg-blue-50 hover:text-blue-600 rounded-2xl transition-all"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <div className="pt-4">
                <Link 
                  to="/hire" 
                  onClick={() => setIsOpen(false)}
                  className="block w-full btn-primary text-center py-4 shadow-xl"
                >
                  {t('nav.find_worker')}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

