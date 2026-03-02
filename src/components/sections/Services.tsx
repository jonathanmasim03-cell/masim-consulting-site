import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Megaphone, 
  Users, 
  Lightbulb, 
  GraduationCap, 
  Database,
  Monitor,
  UserCheck,
  Building2
} from 'lucide-react';

const services = [
  {
    icon: <Users className="w-8 h-8" />,
    title: "Social Media Management & Community Management",
    features: [
      "Gestion complète des réseaux sociaux",
      "Création de contenu",
      "Animation de communauté",
      "Analyse des performances"
    ]
  },
  {
    icon: <Megaphone className="w-8 h-8" />,
    title: "Publicité en ligne",
    features: [
      "Meta Ads",
      "Campagnes sponsorisées",
      "Optimisation des conversions"
    ]
  },
  {
    icon: <Lightbulb className="w-8 h-8" />,
    title: "Élaboration de stratégie digitale",
    features: [
      "Audit digital",
      "Plan marketing",
      "Tunnel de conversion",
      "Stratégie de contenu"
    ]
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: "Formation Excel d’entreprise",
    features: [
      "Tableaux de bord",
      "Automatisation",
      "Analyse avancée"
    ]
  },
  {
    icon: <Database className="w-8 h-8" />,
    title: "Data Analysis & Visualisation",
    features: [
      "Collecte (Kobo Collect, ODK)",
      "Traitement de données",
      "Analyse Excel",
      "Dashboards Power BI"
    ]
  }
];

const trainingModes = [
  { icon: <Monitor className="w-5 h-5" />, label: "En ligne" },
  { icon: <UserCheck className="w-5 h-5" />, label: "Personnalisées" },
  { icon: <Building2 className="w-5 h-5" />, label: "Présentiel" }
];

export const Services = () => {
  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">Mes Services</h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Des solutions sur mesure pour booster votre présence digitale et optimiser vos données.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <ul className="space-y-3">
                {service.features.map((feature, fIndex) => (
                  <li key={fIndex} className="flex items-start gap-3 text-slate-600 text-sm">
                    <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-1.5 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 bg-slate-900 rounded-3xl p-8 lg:p-12 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Nos Formations sont disponibles en plusieurs formats :</h3>
              <div className="flex flex-wrap gap-4 mt-6">
                {trainingModes.map((mode, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm">
                    {mode.icon}
                    <span className="font-medium">{mode.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors whitespace-nowrap">
              S'inscrire à une formation
            </button>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-10 blur-[80px] -translate-y-1/2 translate-x-1/2" />
        </div>
      </div>
    </section>
  );
};