import { motion } from "motion/react";

const logos = [
  "NIKE", "APPLE", "SAMSUNG", "ADIDAS", "GUCCI", "PRADA", "ROLEX", "TESLA"
];

export default function LogoMarquee() {
  return (
    <section className="py-24 bg-white overflow-hidden border-y border-black/5">
      <div className="container mx-auto px-6 mb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] opacity-40">
          The agency behind the world's most influential movers
        </p>
      </div>
      
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex items-center gap-24 pr-24"
        >
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-24">
              {logos.map((logo) => (
                <span 
                  key={logo} 
                  className="text-6xl md:text-8xl font-display font-black tracking-tighter opacity-10 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  {logo}
                </span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
