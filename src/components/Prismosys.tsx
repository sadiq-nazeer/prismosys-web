import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Diamond, Code2, Cpu, Globe, ArrowRight, Layers, Zap, ShieldCheck, X, Sparkles, Target, Heart } from 'lucide-react';

const philosophyItems = [
  {
    icon: Sparkles,
    title: "Prismatic Thinking",
    desc: "We analyze every challenge through multiple lenses—performance, security, and human experience—to find the optimal path forward."
  },
  {
    icon: Target,
    title: "Structural Integrity",
    desc: "Our code is built like a diamond: high-pressure tested, structurally sound, and transparently architected."
  },
  {
    icon: Heart,
    title: "Human-Centric Engineering",
    desc: "Technology should be invisible. We focus on the human at the other end of the screen, ensuring every interaction feels natural."
  },
  {
    icon: Zap,
    title: "Continuous Refraction",
    desc: "Innovation is not a destination. We constantly iterate, refining our solutions until they reach absolute clarity."
  }
];

export const PhilosophyModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % philosophyItems.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl glass rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <div className="absolute top-6 right-6 z-10">
              <button 
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 h-full min-h-[500px]">
              <div className="p-12 bg-gradient-to-br from-prism-1/20 to-prism-2/20 border-r border-white/10 flex flex-col justify-center">
                <h2 className="text-sm uppercase tracking-[0.4em] text-prism-1 font-bold mb-6">Our Philosophy</h2>
                <h3 className="text-4xl font-display font-bold leading-tight mb-8">
                  The Prismatic <br /> Manifesto.
                </h3>
                <p className="text-white/60 leading-relaxed italic font-serif text-lg">
                  "We believe that software is not just a tool, but a refraction of human intent. Our mission is to ensure that intent is clear, powerful, and beautiful."
                </p>
              </div>
              
              <div className="p-12 relative flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ 
                      opacity: 0, 
                      x: window.innerWidth < 768 ? 50 : 0, 
                      y: window.innerWidth >= 768 ? 50 : 0 
                    }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    exit={{ 
                      opacity: 0, 
                      x: window.innerWidth < 768 ? -50 : 0, 
                      y: window.innerWidth >= 768 ? -50 : 0 
                    }}
                    transition={{ duration: 0.6, ease: "circOut" }}
                    className="space-y-6 text-center md:text-left"
                  >
                    <div className="mx-auto md:mx-0 w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8">
                      {(() => {
                        const Icon = philosophyItems[activeIndex].icon;
                        return <Icon className="w-8 h-8 text-prism-1" />;
                      })()}
                    </div>
                    <h4 className="text-3xl font-display font-bold mb-4">{philosophyItems[activeIndex].title}</h4>
                    <p className="text-lg text-white/40 leading-relaxed max-w-md mx-auto md:mx-0">
                      {philosophyItems[activeIndex].desc}
                    </p>
                    
                    <div className="flex justify-center md:justify-start gap-2 mt-8">
                      {philosophyItems.map((_, i) => (
                        <div 
                          key={i}
                          className={`h-1 rounded-full transition-all duration-500 ${
                            i === activeIndex ? 'w-8 bg-prism-1' : 'w-2 bg-white/10'
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2"
    >
      <div className="w-10 h-10 glass rounded-lg flex items-center justify-center">
        <Diamond className="text-prism-1 w-6 h-6" />
      </div>
      <span className="font-display font-bold text-xl tracking-tighter uppercase">Prismosys</span>
    </motion.div>
    
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest text-white/60"
    >
      <a href="#services" className="hover:text-white transition-colors">Services</a>
      <a href="#process" className="hover:text-white transition-colors">Process</a>
      <a href="#work" className="hover:text-white transition-colors">Work</a>
      <a href="#contact" className="px-5 py-2 glass rounded-full text-white hover:bg-white/10 transition-all">Start Project</a>
    </motion.div>
  </nav>
);

export const Hero = ({ onPhilosophyClick }: { onPhilosophyClick: () => void }) => (
  <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden">
    {/* Prismatic Background Elements */}
    <div className="absolute inset-0 prism-bg -z-10" />
    <motion.div 
      animate={{ 
        scale: [1, 1.2, 1],
        rotate: [0, 90, 0],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute top-1/4 -left-20 w-96 h-96 bg-prism-1/20 refraction-blur rounded-full" 
    />
    <motion.div 
      animate={{ 
        scale: [1.2, 1, 1.2],
        rotate: [0, -90, 0],
      }}
      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      className="absolute bottom-1/4 -right-20 w-96 h-96 bg-prism-4/20 refraction-blur rounded-full" 
    />

    <div className="max-w-6xl w-full text-center relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="font-display text-[12vw] md:text-[8vw] leading-[0.85] font-black uppercase tracking-tighter mb-8">
          Refracting <br />
          <span className="text-gradient italic font-serif lowercase font-normal">the future</span>
        </h1>
      </motion.div>

      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 1 }}
        className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 font-light leading-relaxed mb-12"
      >
        Prismosys is a boutique software engineering studio. We build high-performance digital architectures that transform complex problems into crystalline solutions.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4"
      >
        <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-prism-1 hover:text-white transition-all flex items-center gap-2 group">
          View Our Solutions <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        <button 
          onClick={onPhilosophyClick}
          className="px-8 py-4 glass rounded-full font-medium hover:bg-white/10 transition-all"
        >
          Our Philosophy
        </button>
      </motion.div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">Scroll to explore</span>
      <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
    </motion.div>
  </section>
);

export const ServiceCard = ({ icon: Icon, title, description, delay }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="glass p-8 rounded-3xl group hover:border-prism-1/50 transition-all"
  >
    <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      <Icon className="text-prism-1 w-6 h-6" />
    </div>
    <h3 className="text-2xl font-display font-bold mb-4">{title}</h3>
    <p className="text-white/50 leading-relaxed">{description}</p>
  </motion.div>
);

export const Services = () => (
  <section id="services" className="py-32 px-6 bg-zinc-950">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end mb-20">
        <div>
          <h2 className="text-sm uppercase tracking-[0.4em] text-prism-1 font-bold mb-4">Capabilities</h2>
          <h3 className="text-5xl md:text-7xl font-display font-bold leading-tight">
            Engineering <br /> Excellence.
          </h3>
        </div>
        <p className="text-xl text-white/40 font-light leading-relaxed">
          We don't just write code. We architect ecosystems. Our approach combines rigorous engineering with avant-garde design thinking.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ServiceCard 
          icon={Code2}
          title="Custom Software"
          description="Bespoke applications built with modern stacks. Scalable, secure, and performant by design."
          delay={0.1}
        />
        <ServiceCard 
          icon={Cpu}
          title="AI Integration"
          description="Leveraging neural architectures to automate intelligence and enhance decision-making."
          delay={0.2}
        />
        <ServiceCard 
          icon={Globe}
          title="Cloud Native"
          description="Distributed systems that live in the cloud. High availability and global scale as standard."
          delay={0.3}
        />
      </div>
    </div>
  </section>
);

export const Process = () => (
  <section id="process" className="py-32 px-6 relative overflow-hidden">
    <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
    
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h2 className="text-sm uppercase tracking-[0.4em] text-white/40 mb-4">The Refraction Method</h2>
        <h3 className="text-4xl md:text-6xl font-display font-bold">How we bring clarity to chaos.</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        {[
          { step: "01", title: "Spectrum", desc: "Deep discovery and strategic alignment.", icon: Layers },
          { step: "02", title: "Focus", desc: "Architectural design and prototyping.", icon: Zap },
          { step: "03", title: "Refract", desc: "Iterative development and engineering.", icon: Code2 },
          { step: "04", title: "Illuminate", desc: "Deployment and continuous evolution.", icon: ShieldCheck },
        ].map((item, i) => (
          <div key={i} className="relative">
            <span className="text-8xl font-display font-black text-white/5 absolute -top-10 -left-4">{item.step}</span>
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-3">
                <item.icon className="w-5 h-5 text-prism-1" />
                {item.title}
              </h4>
              <p className="text-white/50">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export const Footer = () => (
  <footer id="contact" className="py-20 px-6 border-t border-white/10">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
      <div>
        <div className="flex items-center gap-2 mb-8">
          <Diamond className="text-prism-1 w-8 h-8" />
          <span className="font-display font-bold text-2xl tracking-tighter uppercase">Prismosys</span>
        </div>
        <p className="text-white/40 max-w-sm mb-12">
          Building the next generation of digital infrastructure. Based in the future, operating globally.
        </p>
        <div className="flex gap-6 text-sm uppercase tracking-widest font-bold">
          <a href="#" className="hover:text-prism-1 transition-colors">Twitter</a>
          <a href="#" className="hover:text-prism-1 transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-prism-1 transition-colors">GitHub</a>
        </div>
      </div>
      
      <div className="glass p-10 rounded-3xl">
        <h4 className="text-2xl font-display font-bold mb-6">Start a conversation</h4>
        <form className="space-y-4">
          <input type="text" placeholder="Name" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-prism-1 transition-colors" />
          <input type="email" placeholder="Email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-prism-1 transition-colors" />
          <textarea placeholder="Tell us about your project" rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-prism-1 transition-colors"></textarea>
          <button className="w-full py-4 bg-prism-1 text-white font-bold rounded-xl hover:bg-prism-2 transition-all">
            Send Message
          </button>
        </form>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/20 uppercase tracking-widest">
      <span>© 2026 Prismosys. All rights reserved.</span>
      <div className="flex gap-8">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Service</a>
      </div>
    </div>
  </footer>
);
