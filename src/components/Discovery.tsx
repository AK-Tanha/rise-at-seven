import { motion } from "motion/react";
import { Search, Zap, Globe } from "lucide-react";

export default function Discovery() {
  return (
    <section className="py-32 px-6 bg-[#f5f5f5]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <h2 className="text-7xl md:text-8xl font-display font-bold leading-[0.9] tracking-tighter mb-12">
              DRIVING<br />
              <span className="text-accent">DEMAND</span> &<br />
              DISCOVERY
            </h2>
            <p className="text-2xl font-light leading-relaxed opacity-70 mb-12 max-w-xl">
              We create ecosystems where brands don't just exist—they lead. Through strategic design and technological edge, we bridge the gap between product and person.
            </p>
            
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-black text-white rounded-full text-sm font-bold uppercase tracking-widest"
            >
              Our Methodology
            </motion.button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-8 bg-white rounded-3xl space-y-6 shadow-sm hover:shadow-xl transition-shadow border border-black/5">
              <Zap className="w-12 h-12 text-accent" />
              <h3 className="text-2xl font-bold uppercase tracking-tight">Demand Gen</h3>
              <p className="opacity-60">High-conversion funnels built on behavioral psychology and creative excellence.</p>
            </div>
            
            <div className="p-8 bg-white rounded-3xl space-y-6 shadow-sm hover:shadow-xl transition-shadow border border-black/5 sm:mt-12">
              <Search className="w-12 h-12 text-accent" />
              <h3 className="text-2xl font-bold uppercase tracking-tight">Discovery</h3>
              <p className="opacity-60">Semantic resonance and SEO dominance to ensure your brand is found where it matters most.</p>
            </div>

            <div className="p-8 bg-black text-white rounded-3xl space-y-6 shadow-sm hover:shadow-xl transition-shadow sm:col-span-2 flex items-center gap-8 translate-y-[-24px]">
              <Globe className="w-16 h-16 shrink-0 opacity-40 text-accent" />
              <div>
                <h3 className="text-2xl font-bold uppercase tracking-tight mb-2">Global Impact</h3>
                <p className="opacity-60">Scale across borders without losing the local soul of your brand narrative.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
