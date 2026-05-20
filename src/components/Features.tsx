import { motion } from "motion/react";
import { Zap, Heart, Star, ShoppingBag, Clock, MapPin } from "lucide-react";

export default function Features() {
  const features = [
    {
      title: "Cremosidade Gold",
      description: "Textura perfeita que derrete na boca.",
      icon: <Zap size={32} />
    },
    {
      title: "Seu Estilo",
      description: "Montamos do seu jeito com acompanhamentos frescos.",
      icon: <ShoppingCart size={32} />
    },
    {
      title: "Produtos Premium",
      description: "Ingredientes de alta qualidade para o melhor sabor.",
      icon: <Star size={32} />
    },
    {
      title: "Atendimento Nota 10",
      description: "Carinho e atenção em cada pedido recebido.",
      icon: <Heart size={32} />
    },
    {
      title: "Entrega Rápida",
      description: "Levamos até você pelo iFood, 99Food ou entrega direta.",
      icon: <Clock size={32} />
    },
    {
      title: "No Alto do Vale",
      description: "Estamos localizados estratégicamente para te servir melhor.",
      icon: <MapPin size={32} />
    }
  ];

  return (
    <section className="py-24 bg-bg-matte">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Por que escolher o Viana Gold Açaí?</h2>
          <p className="text-lg text-gray-400">Diferenciais que fazem a gente ser o número 1 no seu coração.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-10 bg-white/[0.03] rounded-3xl border border-white/5 hover:border-neon-purple/50 transition-all hover:-translate-y-2 h-full text-center group glass-card"
            >
              <div className="w-20 h-20 bg-neon-purple/20 rounded-2xl flex items-center justify-center mx-auto mb-8 text-neon-green shadow-sm group-hover:scale-110 group-hover:bg-neon-purple group-hover:text-white transition-all duration-300">
                {feature.icon || <Zap size={40} />}
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-neon-green transition-colors">{feature.title}</h3>
              <p className="text-gray-400 text-lg leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Fixed missing icon imports in the feature list within the same file creation block
function ShoppingCart({ size }: { size: number }) {
  return <ShoppingBag size={size} />;
}
