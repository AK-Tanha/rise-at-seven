import { motion } from "motion/react";
import { Send } from "lucide-react";

export function ReadyToRise() {
  return (
    <section className="py-48 px-6 bg-accent text-white text-center relative overflow-hidden">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto relative z-10"
      >
        <h2 className="heading-huge mb-12">READY<br />TO RISE?</h2>
        <p className="text-2xl opacity-80 mb-12 max-w-2xl mx-auto">
          Let's redefine the boundaries of your brand. Our team is waiting to pilot your next breakthrough.
        </p>
        <button className="px-16 py-8 bg-black text-white rounded-full text-xl font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform flex items-center gap-4 mx-auto">
          Contact Us <Send className="w-6 h-6" />
        </button>
      </motion.div>
      
      {/* Absolute Decorative Text */}
      <div className="absolute top-1/2 left-1/2 translate-x-[-50%] translate-y-[-50%] pointer-events-none select-none">
         <span className="text-[40vw] font-display font-black opacity-10 tracking-widest leading-none">RISE</span>
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer className="bg-black text-white py-24 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-24 mb-24">
          <div className="col-span-1 md:col-span-1">
            <a href="#" className="font-display text-4xl font-bold tracking-tighter block mb-8">RISE.</a>
            <p className="opacity-50 text-sm leading-relaxed max-w-xs">
              A creative agency obsessively focused on building legend-tier digital experiences.
            </p>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Navigation</h4>
            <div className="flex flex-col gap-4 text-lg">
              <a href="#work" className="hover:text-accent transition-colors">Featured Work</a>
              <a href="#agency" className="hover:text-accent transition-colors">Our Ethos</a>
              <a href="#news" className="hover:text-accent transition-colors">Intel</a>
              <a href="#" className="hover:text-accent transition-colors">Careers</a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Offices</h4>
            <div className="flex flex-col gap-4 text-lg opacity-60">
              <p>London • Kings Cross</p>
              <p>New York • Manhattan</p>
              <p>Tokyo • Shibuya</p>
              <p>Virtual • Decentraland</p>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-accent font-bold uppercase tracking-widest text-xs">Social</h4>
            <div className="flex flex-col gap-4 text-lg">
              <a href="#" className="hover:text-accent transition-colors italic">Instagram</a>
              <a href="#" className="hover:text-accent transition-colors italic">LinkedIn</a>
              <a href="#" className="hover:text-accent transition-colors italic">Twitter X</a>
              <a href="#" className="hover:text-accent transition-colors italic">Behance</a>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8 text-xs font-bold uppercase tracking-[0.2em] opacity-40">
          <p>© 2026 RISE AGENCY GROUP. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
