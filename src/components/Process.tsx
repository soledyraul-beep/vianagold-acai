import { motion } from "motion/react";
import { MessageSquare, ListTodo, ShoppingBag, ArrowRight } from "lucide-react";

export default function Process() {
  const steps = [
    {
      icon: <MessageSquare size={32} />,
      title: "Chama no WhatsApp",
      description: "Mande um 'Oi' e peça o nosso cardápio atualizado."
    },
    {
      icon: <ListTodo size={32} />,
      title: "Escolhe sua montagem",
      description: "Diga quais frutas e acompanhamentos você deseja."
    },
    {
      icon: <ShoppingBag size={32} />,
      title: "Recebe fresquinho",
      description: "Preparamos na hora e levamos até você rapidamente."
    }
  ];

  return (
    <section className="py-24 bg-bg-matte">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight italic">Do WhatsApp à <span className="neon-gradient-text inline-block pr-2">Sua Mesa</span></h2>
          <p className="text-xl text-neon-green font-bold uppercase tracking-widest">Processo Gold em 3 Passos</p>
        </div>

        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-[28%] left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent box-border"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="flex flex-col items-center p-10 rounded-[3rem] border border-white/5 bg-white/[0.02] glass-card text-center group hover:border-neon-purple/50 transition-all duration-500 shadow-2xl"
              >
                <div className="relative mb-10">
                  <div className="w-28 h-28 purple-gradient text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(114,9,183,0.3)] relative z-20 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 neon-glow-purple">
                    {step.icon}
                  </div>
                  <div className="absolute -top-3 -right-3 w-14 h-14 bg-neon-green text-black rounded-full flex items-center justify-center text-2xl font-black shadow-[0_0_20px_rgba(167,255,10,0.4)] z-30">
                    {index + 1}
                  </div>
                </div>
                <div className="flex flex-col space-y-4">
                  <h3 className="text-3xl font-black text-white tracking-tight group-hover:text-neon-green transition-colors duration-300">{step.title}</h3>
                  <p className="text-gray-300 text-lg leading-relaxed font-medium">{step.description}</p>
                </div>
                
                {index < steps.length - 1 && (
                  <div className="lg:hidden mt-8 text-neon-purple/40 animate-bounce">
                    <ArrowRight size={48} className="rotate-90" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
