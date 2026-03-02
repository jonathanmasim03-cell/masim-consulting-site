import React from 'react';
import { Rocket, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer = ({ setActiveTab }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">Jonathan Masim</span>
            </div>
            <p className="text-slate-400 leading-relaxed mb-6">
              Expertise digitale et data au service de votre croissance. J'accompagne les entreprises dans leur transformation numérique.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Navigation</h4>
            <ul className="space-y-4">
              <li>
                <button onClick={() => setActiveTab('home')} className="text-slate-400 hover:text-white transition-colors">Accueil</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('services')} className="text-slate-400 hover:text-white transition-colors">Services</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="text-slate-400 hover:text-white transition-colors">À propos</button>
              </li>
              <li>
                <button onClick={() => setActiveTab('contact')} className="text-slate-400 hover:text-white transition-colors">Contact</button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li>Social Media Management</li>
              <li>Publicité en ligne (Ads)</li>
              <li>Stratégie Digitale</li>
              <li>Formation Excel & Power BI</li>
              <li>Analyse de données</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-slate-400">
              <li>+243 829 395 897</li>
              <li>jonathanmasim03@gmail.com</li>
              <li>Kinshasa, République Démocratique du Congo</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {currentYear} Jonathan Masim. Tous droits réservés.</p>
          <p>Design par Light Digital Agency</p>
        </div>
      </div>
    </footer>
  );
};