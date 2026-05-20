import { motion } from "motion/react";
import { MessageCircle } from "lucide-react";

interface CTASectionProps {
  title: string;
  subtitle: string;
  highlight?: boolean;
}

export default function CTASection({ title, subtitle, highlight = false }: CTASectionProps) {
  const whatsappUrl = "https://wa.me/5562993187489?text=Olá! Gostaria de fazer um pedido de açaí.";

  return (
    <section className={`py-24 overflow-hidden ${highlight ? 'purple-gradient text-white' : 'bg-bg-matte border-y border-white/5'}`}>
      <div className="container mx-auto px-4 md:px-6 relative">
        <div className="flex flex-col items-center text-center space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-4 max-w-3xl"
          >
            <h2 className={`text-4xl md:text-6xl font-bold tracking-tight ${highlight ? 'text-white' : 'neon-gradient-text'}`}>{title}</h2>
            <p className={`text-xl font-medium ${highlight ? 'text-white/90' : 'text-gray-400'}`}>
              {subtitle}
            </p>
          </motion.div>

          <motion.a
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: "#FF4DDA",
              boxShadow: highlight ? "0 0 30px rgba(255, 255, 255, 0.4)" : "0 0 30px rgba(255, 0, 200, 0.4)" 
            }}
            whileTap={{ scale: 0.95 }}
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className={`flex items-center space-x-4 px-12 py-6 rounded-full text-2xl font-black shadow-2xl transition-all duration-300 ${
              highlight 
                ? 'bg-white text-neon-purple hover:text-white' 
                : 'bg-neon-pink text-white neon-glow-pink'
            }`}
          >
            <MessageCircle size={32} />
            <span>Fazer Pedido Agora</span>
          </motion.a>
        </div>

        {/* Abstract background blobs for highlight mode */}
        {highlight && (
          <>
            <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-64 h-64 bg-neon-purple/50 rounded-full blur-3xl"></div>
          </>
        )}
      </div>
    </section>
  );
}
