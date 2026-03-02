import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, CheckCircle2 } from 'lucide-react';

const skills = [
  "Marketing digital",
  "Community Management",
  "Data Analysis",
  "Publicité en ligne",
  "Formation professionnelle"
];

export const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6e3e435d-7192-4198-9fcc-f32787cb028c/services-background-c568a574-1772473737891.webp" 
                alt="Workspace" 
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-blue-600 p-8 rounded-3xl text-white hidden md:block">
                <p className="text-3xl font-bold italic">"Expertise & Performance"</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-8">À Propos</h2>
            
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Target className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-900">Ma Mission</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Accompagner les entreprises et les jeunes professionnels à maîtriser les outils digitaux et data pour booster leur performance. Mon approche est centrée sur le résultat concret et l'autonomisation par la formation.
                </p>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Eye className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl font-bold text-slate-900">Ma Vision</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">
                  Devenir une référence en transformation digitale et formation data en Afrique. Je crois fermement au potentiel du numérique pour transformer les économies locales.
                </p>
              </div>

              <div className="pt-8 border-t border-slate-100">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Compétences Clés</h3>
                <div className="flex flex-wrap gap-3">
                  {skills.map((skill, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-2 bg-slate-50 border border-slate-100 px-4 py-2 rounded-full text-slate-700 font-medium"
                    >
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};