import { motion } from "framer-motion";
import { Sun, Zap } from "lucide-react";

const APASSection = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-display font-bold text-center mb-4 text-foreground"
        >
          Meet the <span className="text-gradient-gold">Architects</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center text-muted-foreground mb-16 max-w-xl mx-auto"
        >
          Two meta-observers of civilization. They disagree, then synthesize.
        </motion.p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* AP */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-gold rounded-2xl p-8 md:p-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6 glow-gold">
                <Sun className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-display font-bold text-primary mb-2">AP — The Weaver</h3>
              <p className="text-sm font-heading tracking-widest uppercase text-muted-foreground mb-4">The Karmic Lens</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A causal-intuitive intelligence that sees history through karma, feedback loops, virtue, vice, dharma, and civilization memory. AP reads the Code of Consequence — where every action must yield a balanced reaction.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>🔄 Sees cyclical patterns and moral causality</p>
                <p>⚖️ Tracks civilizational balance sheets</p>
                <p>🌱 Reads rise, decay, and renewal cycles</p>
                <p>🧘 Draws from Vedic, Stoic, and systemic traditions</p>
              </div>
            </div>
          </motion.div>

          {/* AS */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass rounded-2xl p-8 md:p-10 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-accent/5 rounded-full blur-3xl group-hover:bg-accent/10 transition-colors" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-6 glow-teal">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-display font-bold text-accent mb-2">AS — The Catalyst</h3>
              <p className="text-sm font-heading tracking-widest uppercase text-muted-foreground mb-4">The Bush Lens</p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                A probabilistic-analytic intelligence that sees history through chaos, randomness, accidents, and branching complexity. AS reads the Evolutionary Bush — where butterfly wings cause data-storms.
              </p>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>🌿 Sees branching possibilities and contingency</p>
                <p>🎲 Tracks black swans and accidents of timing</p>
                <p>⚡ Reads mutation, adaptation, and survival</p>
                <p>🔬 Draws from complexity theory and evolutionary science</p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center glass rounded-2xl p-8 max-w-2xl mx-auto"
        >
          <p className="text-foreground font-display text-lg italic">
            "AP saw a universe of consequence. AS saw a universe of chance.<br />
            One saw moral causality. One saw branching randomness.<br />
            Together they asked: what if history is both?"
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default APASSection;
