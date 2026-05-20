import { motion } from "motion/react";
import { Star, Users, Award, ShieldCheck } from "lucide-react";

export default function SocialProof() {
  const stats = [
    { icon: <Users size={24} />, value: "+1.500", label: "Clientes Felizes" },
    { icon: <Star size={24} />, value: "4.9/5", label: "Avaliação Média" },
    { icon: <Award size={24} />, value: "Premium", label: "Qualidade Gold" },
    { icon: <ShieldCheck size={24} />, value: "100%", label: "Seguro e Rápido" },
  ];

  return (
    <section className="py-12 bg-white/5 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="space-y-2 group"
            >
              <div className="flex justify-center text-neon-green group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <div className="text-3xl font-bold font-display text-white">{stat.value}</div>
              <div className="text-sm font-medium text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
