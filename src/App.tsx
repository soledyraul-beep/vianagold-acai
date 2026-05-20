/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Hero from "./components/Hero";
import SocialProof from "./components/SocialProof";
import About from "./components/About";
import Gallery from "./components/Gallery";
import Features from "./components/Features";
import CTASection from "./components/CTASection";
import Process from "./components/Process";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="antialiased scroll-smooth">
      <Hero />
      <SocialProof />
      <About />
      <Gallery />
      <Features />
      <CTASection 
        title="Bateu aquela vontade? A gente tá esperando você!" 
        subtitle="O sabor premium do Viana Gold, preparado com todo carinho."
      />
      <Process />
      <CTASection 
        title="Hoje é dia de Viana Gold Açaí!" 
        subtitle="Não deixe para amanhã o açaí que você pode tomar hoje."
        highlight={true}
      />
      <Footer />
    </main>
  );
}

