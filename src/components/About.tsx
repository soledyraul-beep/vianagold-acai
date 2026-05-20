import { motion } from "motion/react";
import { CheckCircle2, Zap } from "lucide-react";

export default function About() {
  const bullets = [
    "Açaí Gold Cremoso",
    "Coberturas Selecionadas",
    "Montagem Personalizada",
    "Qualidade Garantida"
  ];

  return (
    <section className="py-24 bg-bg-matte overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-neon-purple/10 rounded-3xl -rotate-2 group-hover:rotate-0 transition-transform duration-500"></div>
              <img 
                src="https://i.imgur.com/J1Khwal.png" 
                alt="Viana Gold Açaí" 
                className="relative z-10 w-full h-[500px] object-cover rounded-2xl shadow-xl border-2 border-neon-purple/20"
                id="about-image"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 space-y-10"
          >
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">Experiência <span className="neon-gradient-text">Gold</span> em cada detalhe</h2>
              <p className="text-lg text-gray-400 leading-relaxed font-medium">
                No Viana Gold Açaí, nossa missão é proporcionar o momento mais saboroso do seu dia. 
                Com ingredientes de primeira linha e um açaí extremamente cremoso, 
                garantimos uma experiência que vai além do convencional.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {bullets.map((bullet, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-neon-purple/30 transition-colors"
                >
                  <CheckCircle2 className="text-neon-green flex-shrink-0" size={20} />
                  <span className="font-bold text-white tracking-tight">{bullet}</span>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              animate={{ 
                borderColor: ["rgba(255,255,255,0.1)", "rgba(167,255,10,0.4)", "rgba(255,255,255,0.1)"],
                boxShadow: [
                  "0 25px 50px -12px rgba(0,0,0,0.5)", 
                  "0 0 40px rgba(167, 255, 10, 0.2)", 
                  "0 25px 50px -12px rgba(0,0,0,0.5)"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              viewport={{ once: true }}
              className="p-8 rounded-[2.5rem] bg-gradient-to-br from-neon-purple/20 via-transparent to-neon-pink/10 border border-white/10 relative overflow-hidden shadow-2xl group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-neon-green/10 blur-3xl -translate-y-16 translate-x-16 rounded-full group-hover:bg-neon-green/20 transition-all duration-700"></div>
              <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
                <div className="w-14 h-14 bg-neon-green text-black rounded-2xl flex items-center justify-center rotate-6 group-hover:rotate-0 transition-transform duration-500 shadow-neon-glow-green flex-shrink-0">
                  <Zap size={28} fill="currentColor" />
                </div>
                <p className="text-xl md:text-2xl font-black text-white leading-tight tracking-tight italic uppercase">
                  "Delivery ou Loja Física — O melhor açaí está no <span className="text-neon-green">Viana Gold!</span>"
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
