import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";
import { 
  Zap, 
  Target, 
  Cpu, 
  Globe, 
  MessageCircle, 
  BarChart3, 
  Layers, 
  Rocket,
  ArrowDown
} from "lucide-react";

const services = [
  { id: "01", icon: <Rocket />, title: "Amplify", side: "left" },
  { id: "02", icon: <Globe />, title: "Location", side: "right" },
  { id: "03", icon: <Cpu />, title: "AI Agents", side: "left" },
  { id: "04", icon: <MessageCircle />, title: "MessageIt", side: "right" },
  { id: "05", icon: <Zap />, title: "Create", side: "left" },
  { id: "06", icon: <Target />, title: "Influence", side: "right" },
  { id: "07", icon: <BarChart3 />, title: "Analytics", side: "left" },
  { id: "08", icon: <Layers />, title: "Proposal", side: "right" },
];

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div ref={containerRef} className="bg-[#080808] text-white font-sans selection:bg-chnc-green selection:text-black">
      
      {/* Hero Section */}
      <section className="h-screen flex flex-col items-center justify-center relative border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,0,0.05),transparent_70%)]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center"
        >
          <p className="text-chnc-green font-display text-sm tracking-[0.5em] uppercase mb-8">
            The Unified Conduit
          </p>
          <h1 className="text-[15vw] font-display font-black leading-[0.8] tracking-tighter uppercase">
            POWERED<br />
            <span className="text-chnc-green">BY CHNC</span>
          </h1>
        </motion.div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 text-white/20"
        >
          <ArrowDown size={32} />
        </motion.div>
      </section>

      {/* The Conduit Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-40">
        
        {/* Central Spine (The Funnel) */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 z-0">
          <motion.div 
            style={{ scaleY: pathLength }}
            className="w-full h-full bg-chnc-green origin-top shadow-[0_0_20px_rgba(0,255,0,0.5)]"
          />
        </div>

        {/* Services Flow */}
        <div className="relative z-10 space-y-40">
          {services.map((service, idx) => (
            <ServiceRow key={service.id} service={service} index={idx} />
          ))}
        </div>

        {/* The Core (Bottom) */}
        <div className="pt-60 pb-20 flex flex-col items-center relative z-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative group"
          >
            <div className="absolute -inset-20 bg-chnc-green/20 blur-[100px] rounded-full group-hover:bg-chnc-green/40 transition-all duration-700" />
            <div className="relative bg-[#080808] border-2 border-chnc-green p-16 md:p-24 rounded-full">
              <h2 className="text-8xl md:text-[12rem] font-display font-black tracking-tighter leading-none">
                CHNC
              </h2>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-chnc-green text-black px-6 py-1 font-display text-xs font-bold tracking-widest uppercase">
                The Core
              </div>
            </div>
          </motion.div>
          
          <p className="mt-20 text-white/40 font-display text-sm tracking-[1em] uppercase text-center max-w-lg">
            Where every service converges into absolute market dominance.
          </p>
        </div>
      </section>

      {/* Dashboard Preview (The Result) */}
      <section className="bg-white text-black py-40 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase mb-4 block">The Interface</span>
              <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter leading-none mb-8">
                COMMAND<br />CENTRAL.
              </h2>
              <p className="text-xl leading-relaxed text-black/60 max-w-md">
                A technical masterpiece designed for clarity. Every module flows into a single, high-fidelity dashboard that gives you total control over your digital empire.
              </p>
            </div>
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-black p-4 rounded-3xl shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/tech/1200/800" 
                  alt="Dashboard" 
                  className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/10 text-center">
        <div className="text-[10vw] font-display font-black opacity-5 tracking-tighter">CHNC</div>
        <p className="text-white/20 text-xs tracking-[0.5em] uppercase mt-[-2vw]">The Opportunity Creators</p>
      </footer>
    </div>
  );
}

function ServiceRow({ service, index }: any) {
  const isLeft = service.side === "left";

  return (
    <div className={`flex items-center w-full ${isLeft ? "justify-start" : "justify-end"}`}>
      <motion.div 
        initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ margin: "-100px" }}
        className={`w-full md:w-1/2 flex ${isLeft ? "flex-row" : "flex-row-reverse"} items-center gap-10 group`}
      >
        {/* Number & Icon */}
        <div className="flex flex-col items-center">
          <span className="text-chnc-green font-display text-4xl font-black mb-2 opacity-20 group-hover:opacity-100 transition-opacity">
            {service.id}
          </span>
          <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:border-chnc-green group-hover:text-chnc-green transition-all duration-500 bg-[#080808] relative z-10">
            {service.icon}
          </div>
        </div>

        {/* Content */}
        <div className={`${isLeft ? "text-left" : "text-right"} flex-1`}>
          <h3 className="text-4xl md:text-6xl font-display font-bold tracking-tighter uppercase group-hover:text-chnc-green transition-colors">
            {service.title}
          </h3>
          <p className="text-white/40 text-sm mt-4 max-w-xs inline-block">
            Integrated module flowing into the central CHNC conduit for maximum efficiency.
          </p>
        </div>

        {/* Connector Line to Spine */}
        <div className={`absolute ${isLeft ? "left-[50%] -translate-x-full" : "right-[50%] translate-x-full"} top-1/2 -translate-y-1/2 w-20 h-px bg-white/10 group-hover:bg-chnc-green transition-colors z-0`} />
      </motion.div>
    </div>
  );
}
