import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/message/ZZW3CR5D2P72N1"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 group flex items-center gap-3"
      title="Envoyez un message à Light Digital Agency sur WhatsApp"
    >
      <span className="hidden group-hover:block bg-white text-slate-800 px-4 py-2 rounded-full shadow-xl border border-slate-100 text-sm font-medium animate-in fade-in slide-in-from-right-4">
        Envoyez un message à Light Digital Agency sur WhatsApp
      </span>
      <div className="bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-colors">
        <MessageCircle className="w-7 h-7" />
      </div>
    </motion.a>
  );
};