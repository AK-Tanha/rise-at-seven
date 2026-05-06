import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    title: "NEO-CIRCUIT",
    category: "Brand Identity / Web",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1000",
    color: "#FF3B1D"
  },
  {
    id: "02",
    title: "LUCID DREAM",
    category: "Campaign / Motion",
    image: "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?auto=format&fit=crop&q=80&w=1000",
    color: "#1d4eff"
  },
  {
    id: "03",
    title: "ORBITAL OS",
    category: "Product / UX",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1000",
    color: "#1df7ff"
  },
  {
    id: "04",
    title: "ZENITH",
    category: "Architecture / Creative",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000",
    color: "#ff1dec"
  }
];

export default function FeaturedWork() {
  return (
    <section id="work" className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-24">
          <div>
            <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">Case Studies</span>
            <h2 className="text-6xl md:text-8xl font-display font-bold tracking-tighter">FEATURED WORK</h2>
          </div>
          <button className="hidden md:flex items-center gap-2 font-bold uppercase tracking-widest text-sm border-b-2 border-black pb-2 hover:text-accent hover:border-accent transition-colors">
            View All Work <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {projects.map((project, i) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-black mb-8">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-bottom p-12 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                   <div className="mt-auto">
                      <p className="text-white text-lg opacity-80 mb-2">{project.category}</p>
                      <h3 className="text-white text-5xl font-display font-bold">{project.title}</h3>
                   </div>
                </div>
              </div>
              <div className="flex justify-between items-center px-2">
                <span className="text-4xl font-display font-black opacity-10">{project.id}</span>
                <div className="text-right">
                   <h4 className="font-bold text-xl uppercase tracking-tighter">{project.title}</h4>
                   <p className="opacity-50 text-sm uppercase tracking-widest font-semibold">{project.category}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
