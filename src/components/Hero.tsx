import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 w-full z-50 px-6 py-6 flex justify-between items-center mix-blend-difference text-white"
    >
      <div className="flex items-center gap-8">
        <a href="#" className="font-display text-2xl font-bold tracking-tighter">RISE.</a>
        <div className="hidden md:flex items-center gap-6 text-sm font-medium uppercase tracking-widest">
          <a href="#work" className="hover:opacity-50 transition-opacity">Work</a>
          <a href="#agency" className="hover:opacity-50 transition-opacity">Agency</a>
          <a href="#news" className="hover:opacity-50 transition-opacity">News</a>
        </div>
      </div>
      
      <button className="px-6 py-2 border border-white rounded-full text-sm font-medium uppercase tracking-widest hover:bg-white hover:text-black transition-colors flex items-center gap-2">
        Start Project <ArrowUpRight className="w-4 h-4" />
      </button>
    </motion.nav>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-[110vh] flex flex-col justify-center px-6 pt-20 overflow-hidden bg-black text-white">
      <motion.div 
        style={{ y: y1, opacity }}
        className="max-w-7xl mx-auto w-full"
      >
        <span className="inline-block text-accent font-heading font-semibold uppercase tracking-[0.3em] text-sm mb-6">
          Global Creative Partner
        </span>
        <h1 className="heading-huge mb-12">
          CRAFTING<br />
          <motion.span 
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-accent italic"
          >
            FUTURE 
          </motion.span> 
          LEGENDS
        </h1>
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-12">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="max-w-md text-xl leading-relaxed opacity-60 font-light"
          >
            We partner with ambitious brands to drive demand, discovery, and digital dominance across physical and virtual spaces.
          </motion.p>
          
          <motion.div 
            initial={{ scale: 0, rotate: -45 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 12, delay: 0.8 }}
            className="w-32 h-32 rounded-full border border-white/20 flex items-center justify-center group cursor-pointer hover:bg-accent hover:border-accent transition-all duration-500"
          >
            <div className="text-center group-hover:scale-110 transition-transform">
              <span className="block text-[10px] uppercase tracking-widest mb-1">Scroll</span>
              <div className="w-0.5 h-8 bg-white mx-auto"></div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Background Decorative element */}
      <div className="absolute top-1/2 right-[-10%] w-[60vw] h-[60vw] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
}
