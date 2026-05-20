import { motion } from "motion/react";
import { MessageCircle, Star } from "lucide-react";

export default function Hero() {
  const whatsappUrl = "https://wa.me/5562993187489?text=Olá! Gostaria de fazer um pedido de açaí.";

  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-12 overflow-hidden bg-bg-matte">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col items-start space-y-6"
          >
            <div className="inline-block px-4 py-2 bg-neon-purple/20 text-neon-green rounded-full text-sm font-semibold tracking-wide uppercase border border-neon-green/20 shadow-sm">
              O Açaí nº 1 do Alto do Vale
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[1.1] md:leading-tight tracking-tighter text-white italic">
              Experimente a <span className="gold-gradient-text inline-block pr-4 pb-1">Cremosidade Gold</span> na sua casa.
            </h1>
            <p className="text-xl text-gray-300 max-w-lg leading-relaxed font-medium">
              Esqueça os cristais de gelo. Peça agora o açaí mais cremoso de Goiânia, montado do seu jeito e entregue em tempo recorde.
            </p>
            
            <div className="flex flex-col space-y-4 w-full sm:w-auto">
              <motion.a
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "#FF4DDA",
                  boxShadow: "0 0 40px rgba(255, 0, 200, 0.4)" 
                }}
                whileTap={{ scale: 0.95 }}
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center space-x-3 px-10 py-5 bg-neon-pink text-white rounded-full text-xl font-black shadow-xl transition-all duration-300 neon-glow-pink"
                id="cta-hero-whatsapp"
              >
                <MessageCircle size={28} />
                <span>QUERO MEU AÇAÍ AGORA</span>
              </motion.a>
              <div className="flex items-center space-x-2 text-sm text-gray-400 font-medium ml-2">
                <div className="flex text-neon-green">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <span>Resposta em menos de 2 minutos</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute inset-0 bg-neon-purple/30 rounded-full blur-3xl -z-10 translate-x-10 translate-y-10"></div>
            <img 
              src="https://i.imgur.com/wWzS7T7.png" 
              alt="Viana Gold Açaí Especial" 
              className="w-full h-auto rounded-3xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 max-h-[600px] object-cover border-4 border-neon-purple/20"
              id="hero-image"
            />
          </motion.div>
        </div>
      </div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-96 h-96 bg-neon-green/5 rounded-full blur-3xl"></div>
    </section>
  );
}
