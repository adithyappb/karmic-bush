import { motion } from "framer-motion";
import { patterns } from "@/data/civilizations";
import { Activity } from "lucide-react";

const PatternEngine = () => {
  return (
    <section className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Activity className="w-5 h-5 text-primary" />
            <span className="text-sm font-heading tracking-widest uppercase text-primary">Pattern Engine</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Recurring <span className="text-gradient-gold">Motifs</span> Across History
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            These patterns appear across civilizations and eras — structural forces that shape rise, stagnation, and renewal.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {patterns.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-5 text-center hover:scale-[1.03] transition-transform"
            >
              <div className="text-3xl mb-3">{p.icon}</div>
              <h3 className="font-heading font-semibold text-foreground text-sm mb-2">{p.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{p.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PatternEngine;
