import { motion } from "motion/react";
import { useState } from "react";
import { X, Maximize2 } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { url: "https://i.imgur.com/pOM3ihw.png", caption: "Combinações Gold" },
    { url: "https://i.imgur.com/8ooq9Yf.png", caption: "Sabor Irresistível" },
    { url: "https://i.imgur.com/bxIUzpn.png", caption: "Cremosidade Única" },
    { url: "https://i.imgur.com/GCXuYye.png", caption: "Toppings Premium" },
    { url: "https://i.imgur.com/10gYLFW.png", caption: "O Melhor Delivery" },
    { url: "https://i.imgur.com/3cnskpe.png", caption: "Viana Gold Experience" },
    { url: "https://i.imgur.com/IxKpmn9.png", caption: "FEEDBACK" },
    { url: "https://i.imgur.com/p9iCCk0.png", caption: "Puro Sabor" }
  ];

  return (
    <section className="py-24 bg-bg-matte">
      <div className="container mx-auto px-4 md:px-6 text-center mb-16">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">Apaixone-se pelo <span className="neon-gradient-text">Sabor</span></h2>
        <div className="h-1.5 w-24 bg-neon-green mx-auto rounded-full mb-6 neon-glow-green"></div>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto italic font-medium">"Imagens reais do que preparamos com exclusividade para você."</p>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer overflow-hidden rounded-2xl shadow-lg bg-white/5 border border-white/10"
              onClick={() => setSelectedImage(img.url)}
              id={`gallery-item-${index}`}
            >
              <img 
                src={img.url} 
                alt={img.caption} 
                className="w-full h-80 object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-neon-purple/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Maximize2 className="text-white" size={32} />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black to-transparent">
                <p className="text-white font-medium text-center">{img.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-8 right-8 text-white hover:text-neon-pink transition-colors">
            <X size={40} />
          </button>
          <motion.img 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            src={selectedImage} 
            alt="Expanded view" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl border-2 border-neon-purple/30"
          />
        </div>
      )}
    </section>
  );
}
