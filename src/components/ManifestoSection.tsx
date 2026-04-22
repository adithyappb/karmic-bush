import { motion } from "framer-motion";

const ManifestoSection = () => {
  return (
    <section id="theory" className="py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">
            What is <span className="text-gradient-gold">Karmic Bush</span> Theory?
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="glass rounded-2xl p-8 md:p-12 space-y-6 text-lg leading-relaxed text-muted-foreground"
        >
          <p className="text-foreground font-display text-xl md:text-2xl italic text-center">
            "History is neither a script nor a dice roll. It is a bush — pruned by consequence, branched by chance."
          </p>
          <div className="w-16 h-px bg-primary mx-auto" />
          <p>
            Some patterns repeat because of <span className="text-primary font-semibold">structural karma</span> — the slow, compounding consequences of a civilization's choices, institutions, incentives, and values. These are the <em>attractors</em> that bend trajectories over generations.
          </p>
          <p>
            Some outcomes erupt from <span className="text-accent font-semibold">stochastic shocks</span> — pandemics, climate events, individual genius, accidents of geography and timing. These are the <em>perturbations</em> that no causal model can fully predict.
          </p>
          <p>
            Karmic Bush Theory holds that civilizational outcomes <span className="text-foreground font-semibold">= structural karma × random shock × cultural response</span>. Karma sets the <span className="text-primary">probability landscape</span>; randomness chooses the <span className="text-accent">specific branch</span>; response determines whether the branch <span className="text-foreground">flowers or breaks</span>.
          </p>
          <p className="text-sm text-muted-foreground/80 pt-4 border-t border-border">
            The theory is <span className="text-foreground">falsifiable</span>: if civilizations with high inequality, ecological overshoot, and elite capture did <em>not</em> show elevated collapse rates after shocks, karma would be illusory. If shocks of similar magnitude produced identical outcomes regardless of structure, randomness would dominate. The historical record shows neither — outcomes cluster by structural state, but the timing and form of transitions are stochastic.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ManifestoSection;
