import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function WhatsNew() {
  return (
    <section id="news" className="py-32 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-24">
        {/* Left Side: Vertical Text Stylized */}
        <div className="relative">
          <div className="flex flex-col gap-0 leading-[0.8] mb-12">
            {"WHAT'S".split("").map((char, i) => (
              <span key={i} className="text-[12vw] md:text-[8vw] font-display font-black tracking-tighter opacity-10">{char}</span>
            ))}
          </div>
          <div className="absolute top-1/2 left-full translate-x-[-50%] translate-y-[-50%] bg-accent p-12 rounded-full text-white rotate-[-15deg] shadow-2xl z-20">
             <span className="font-display font-bold text-4xl block leading-none">FOS25</span>
             <span className="font-mono text-xl opacity-80">3380</span>
          </div>
          <div className="flex flex-col gap-0 leading-[0.8] mt-12 items-end">
            {"NEW".split("").map((char, i) => (
              <span key={i} className="text-[12vw] md:text-[8vw] font-display font-black tracking-tighter opacity-10">{char}</span>
            ))}
          </div>
        </div>

        {/* Right Side: News List */}
        <div className="flex-1 space-y-12 py-12">
           <div className="group cursor-pointer border-b border-black pb-12 transition-colors hover:border-accent">
              <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">May 06, 2026</span>
              <div className="flex justify-between items-start gap-8">
                 <h3 className="text-4xl font-display font-bold leading-tight group-hover:translate-x-4 transition-transform duration-500">RISE NAMED WEBBYS AGENCY OF THE YEAR</h3>
                 <ArrowRight className="w-12 h-12 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
           </div>

           <div className="group cursor-pointer border-b border-black pb-12 transition-colors hover:border-accent">
              <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">April 24, 2026</span>
              <div className="flex justify-between items-start gap-8">
                 <h3 className="text-4xl font-display font-bold leading-tight group-hover:translate-x-4 transition-transform duration-500">THE FUTURE OF SEMANTIC COMMERCE: A GLOBAL WHITE PAPER</h3>
                 <ArrowRight className="w-12 h-12 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
           </div>

           <div className="group cursor-pointer border-b border-black pb-12 transition-colors hover:border-accent">
              <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">March 12, 2026</span>
              <div className="flex justify-between items-start gap-8">
                 <h3 className="text-4xl font-display font-bold leading-tight group-hover:translate-x-4 transition-transform duration-500">SCALING DIGITAL TWINS FOR FASHION RETAIL</h3>
                 <ArrowRight className="w-12 h-12 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
           </div>

           <button className="px-12 py-5 border-2 border-black rounded-full font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
             Discover All Stories
           </button>
        </div>
      </div>
    </section>
  );
}
