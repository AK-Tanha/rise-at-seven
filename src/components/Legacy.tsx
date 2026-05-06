import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function Legacy() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-50%"]);

  return (
    <section ref={containerRef} className="relative py-48 bg-black text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
         <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-accent/30 rounded-full blur-[150px]" />
         <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] bg-blue-500/20 rounded-full blur-[150px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-[15vw] font-display font-black leading-none tracking-tighter mb-24 text-center opacity-5">LEGACY</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-24 relative z-10 max-w-6xl mx-auto items-center">
          <div className="space-y-4">
             <span className="text-8xl font-display font-bold text-accent">15+</span>
             <h3 className="text-2xl font-bold uppercase tracking-widest">Years of Craft</h3>
             <p className="opacity-50 text-lg">A decade and a half of pioneering digital frontiers and setting industry standards.</p>
          </div>
          
          <div className="space-y-4 md:translate-y-12">
             <span className="text-8xl font-display font-bold text-accent">250+</span>
             <h3 className="text-2xl font-bold uppercase tracking-widest">Global Awards</h3>
             <p className="opacity-50 text-lg">Recognized by the most prestigious institutions for excellence in design and innovation.</p>
          </div>

          <div className="space-y-4 md:translate-y-[-12px]">
             <span className="text-8xl font-display font-bold text-accent">4.2B</span>
             <h3 className="text-2xl font-bold uppercase tracking-widest">People Reached</h3>
             <p className="opacity-50 text-lg">Impactful narratives that have resonated across every continent and culture.</p>
          </div>
        </div>
      </div>

      <div className="mt-48 pointer-events-none select-none">
        <motion.div 
          style={{ x }}
          className="flex whitespace-nowrap text-[25vw] font-display font-black leading-none tracking-tighter opacity-[0.03] uppercase italic"
        >
          <span>A Story in Motion • A Story in Motion • A Story in Motion • </span>
        </motion.div>
      </div>
    </section>
  );
}
