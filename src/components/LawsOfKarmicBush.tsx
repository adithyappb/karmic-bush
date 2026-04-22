import { motion } from "framer-motion";
import { Scale, GitBranch, Repeat, Wind, Sigma, Sprout, type LucideIcon } from "lucide-react";
import { laws, type Law } from "@/data/laws";

interface LawPresentation {
  icon: LucideIcon;
  color: string;
  border: string;
  bg: string;
}

const presentationByAxis: Record<Law["axis"], LawPresentation> = {
  AP: {
    icon: Scale,
    color: "text-primary",
    border: "border-primary/30",
    bg: "bg-primary/5",
  },
  AS: {
    icon: GitBranch,
    color: "text-accent",
    border: "border-accent/30",
    bg: "bg-accent/5",
  },
  RESPONSE: {
    icon: Sprout,
    color: "text-foreground",
    border: "border-border",
    bg: "bg-muted/30",
  },
  META: {
    icon: Wind,
    color: "text-foreground",
    border: "border-border",
    bg: "bg-muted/30",
  },
};

// Per-law icon overrides, keyed by slug.
const iconOverrides: Partial<Record<Law["slug"], LucideIcon>> = {
  "karmic-debt": Sigma,
  "cyclical-renewal": Repeat,
};

const LawsOfKarmicBush = () => {
  return (
    <section id="laws" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Scale className="w-5 h-5 text-primary" aria-hidden="true" />
            <span className="text-sm font-heading tracking-widest uppercase text-primary">The Formal Logic</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Six Laws of <span className="text-gradient-gold">Karmic</span> <span className="text-gradient-bush">Bush</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            The theory in axiomatic form. Each law is testable against the historical record and updatable as evidence accumulates.
          </p>
        </motion.div>

        <ol className="grid md:grid-cols-2 gap-5 list-none p-0" aria-label="The Six Laws of Karmic Bush">
          {laws.map((law, i) => {
            const presentation = presentationByAxis[law.axis];
            const Icon = iconOverrides[law.slug] ?? presentation.icon;
            return (
              <motion.li
                key={law.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`glass rounded-2xl p-6 border ${presentation.border} ${presentation.bg} relative overflow-hidden`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`shrink-0 w-12 h-12 rounded-xl ${presentation.bg} border ${presentation.border} flex items-center justify-center`}
                    aria-hidden="true"
                  >
                    <Icon className={`w-5 h-5 ${presentation.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3 mb-1">
                      <span className={`font-display text-xs tracking-widest ${presentation.color} opacity-70`}>
                        LAW {law.n}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-foreground text-lg mb-2">{law.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-3">{law.body}</p>
                    <div className="text-xs font-mono text-foreground/70 bg-background/40 border border-border rounded-lg px-3 py-2">
                      {law.formal}
                    </div>
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 glass rounded-2xl p-8 max-w-3xl mx-auto text-center"
        >
          <p className="text-foreground font-display text-lg italic mb-3">
            "Karma is the gradient. Randomness is the step. History is the walk."
          </p>
          <p className="text-sm text-muted-foreground">
            Karmic Bush is not prophecy. It is a probabilistic grammar for reading civilizational change — one that takes both moral causality and chaotic branching as real, measurable forces.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default LawsOfKarmicBush;
