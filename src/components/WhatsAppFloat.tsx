import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const WhatsAppFloat = () => {
  return (
    <motion.a
      href="https://wa.me/5511950546346"
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-[100] flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-[#25D366] text-white shadow-[0_0_20px_rgba(37,211,102,0.6)] hover:shadow-[0_0_30px_rgba(37,211,102,0.9)] transition-shadow duration-300 cursor-pointer"
      aria-label="Fale conosco pelo WhatsApp"
      title="Fale conosco pelo WhatsApp"
    >
      <MessageCircle className="w-7 h-7 md:w-8 md:h-8 fill-white" strokeWidth={2} />
    </motion.a>
  );
};

