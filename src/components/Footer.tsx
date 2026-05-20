import { Instagram, MapPin, MessageCircle, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-matte border-t border-white/5 text-white py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6 col-span-1 lg:col-span-2">
            <h2 className="text-3xl font-bold tracking-tight">Viana Gold Açaí</h2>
            <p className="text-white/60 max-w-sm leading-relaxed">
              O momento Gold do seu dia. Açaí cremoso, montagem personalizada e o melhor atendimento do Alto do Vale.
            </p>
            <div className="flex items-center space-x-4">
              <a href="https://www.instagram.com/vianagoldacai?igsh=MTdhcm9zYjAydTdkbQ%3D%3D" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 hover:bg-neon-purple hover:text-white rounded-full flex items-center justify-center transition-all border border-white/10">
                <Instagram size={20} />
              </a>
              <a href="https://wa.me/5562993187489" target="_blank" rel="noreferrer" className="w-10 h-10 bg-white/5 hover:bg-neon-pink hover:text-white rounded-full flex items-center justify-center transition-all border border-white/10">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-neon-purple">Onde Estamos</h3>
            <div className="flex items-start space-x-3 text-white/70">
              <MapPin className="text-neon-green flex-shrink-0" size={24} />
              <p>Rua VF-15 QD 16 lote 03<br />Alto do Vale - Goiânia</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-neon-pink">Peça Online</h3>
            <ul className="space-y-2 text-white/70">
              <li>📞 (62) 99318-7489</li>
              <li>🛵 Delivery iFood e 99Food</li>
              <li className="text-neon-green font-medium font-display tracking-wide uppercase text-xs pt-2">✨ Qualidade Gold Garantida</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-white/30 text-sm">
          <p>© {currentYear} Viana Gold Açaí. Todos os direitos reservados.</p>
          <p className="flex items-center">
            Feito com <Heart size={14} className="mx-1 text-neon-pink fill-neon-pink" /> para você
          </p>
        </div>
      </div>
    </footer>
  );
}
