import { motion } from "framer-motion";
import { ArrowDown, Sparkles, Compass } from "lucide-react";
import BushVisualization from "./BushVisualization";

const HeroSection = () => {
  return (
    <section id="top" className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden pt-24">
      {/* Central Bush */}
      <div className="absolute inset-0 flex items-center justify-center opacity-25">
        <BushVisualization />
      </div>

      {/* Aurora glow blobs */}
      <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] rounded-full bg-primary/10 blur-3xl animate-slow-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-accent/10 blur-3xl animate-slow-float pointer-events-none" style={{ animationDelay: "2s" }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="relative z-10 text-center max-w-4xl"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
          className="heading-eyebrow mb-8"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Open-Source Civilization Intelligence</span>
        </motion.div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[1.05] mb-6 tracking-tight">
          <span className="text-gradient-aurora">Karmic</span>
          <span className="text-foreground">Bush</span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-4 font-body leading-relaxed"
        >
          History as <span className="text-primary">consequence</span>. History as <span className="text-accent">chance</span>. History as a living bush.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 1 }}
          className="text-base text-muted-foreground/70 max-w-xl mx-auto mb-12 italic font-body"
        >
          "The Universe remembers in balance; the Bush grows in chaos."
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#civilizations" className="px-8 py-4 rounded-xl btn-primary-gradient font-heading text-base font-semibold tracking-wide inline-flex items-center justify-center gap-2">
            <Compass className="w-4 h-4" />
            Enter the Bush
          </a>
          <a href="#theory" className="px-8 py-4 rounded-xl btn-ghost-glass font-heading text-base font-semibold tracking-wide text-foreground inline-flex items-center justify-center">
            Explore the Theory
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-10 flex items-center justify-center gap-6 text-xs font-heading tracking-[0.2em] uppercase text-muted-foreground/60"
        >
          <span>21 Civilizations</span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
          <span>6 Laws</span>
          <span className="w-1 h-1 rounded-full bg-muted-foreground/40" />
          <span>Dual Lens</span>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 z-10"
      >
        <ArrowDown className="w-5 h-5 text-muted-foreground animate-bounce" />
      </motion.div>
    </section>
  );
};

export default HeroSection;

