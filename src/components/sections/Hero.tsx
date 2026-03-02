import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
}

export const Hero = ({ onContactClick }: HeroProps) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
      <div className="absolute top-0 right-0 -z-10 w-1/3 h-full bg-slate-50 rounded-l-[100px] hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
              <Sparkles className="w-4 h-4" />
              <span>Consultant Freelance & Expert Digital</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
              Je suis <span className="text-blue-600">Jonathan Masim</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto lg:mx-0">
              Freelance spécialisé en Social Media Management, Community Management, collecte, analyse, traitement et visualisation de données avec Kobo Collect, ODK, Excel et Power BI. J’accompagne les entreprises, ONG et entrepreneurs dans leur croissance digitale grâce à des stratégies performantes, des campagnes publicitaires efficaces et des formations professionnelles adaptées aux besoins du marché.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <button 
                onClick={onContactClick}
                className="inline-flex items-center justify-center px-8 py-4 text-white bg-blue-600 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 active:scale-95 group"
              >
                Me contacter
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                className="inline-flex items-center justify-center px-8 py-4 border border-slate-200 text-slate-700 bg-white rounded-xl font-bold hover:bg-slate-50 transition-all active:scale-95"
                onClick={onContactClick}
              >
                Demander un devis
              </button>
              <button 
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-blue-600 text-blue-600 bg-transparent rounded-xl font-bold hover:bg-blue-50 transition-all active:scale-95"
                onClick={() => {
                   document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Réserver une formation
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative"
          >
            <div className="relative w-full max-w-md aspect-[4/5] mx-auto">
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-blue-600 rounded-2xl rotate-3 -z-10 opacity-10" />
              <div className="absolute inset-0 bg-slate-900 rounded-2xl -rotate-2 -z-10 opacity-5" />
              
              <div className="w-full h-full overflow-hidden rounded-2xl shadow-2xl bg-slate-100">
                <img 
                  src="https://storage.googleapis.com/dala-prod-public-storage/attachments/dcb68c5c-42fe-4e3a-a065-a52b33326618/1772473991749_DSC_3205.jpg.jpeg" 
                  alt="Jonathan Masim" 
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-xl hidden sm:block border border-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <span className="text-white font-bold text-lg">5+</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900 leading-none mb-1">Ans d'Expérience</p>
                    <p className="text-xs text-slate-500">Expertise Data & Digital</p>
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="absolute top-6 -left-6 bg-white px-4 py-2 rounded-lg shadow-lg hidden lg:flex items-center gap-2 border border-slate-100">
                <span className="flex h-2 w-2 rounded-full bg-green-500" />
                <span className="text-xs font-bold text-slate-700">Disponible pour de nouveaux projets</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};