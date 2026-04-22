import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

const traditions = [
  { name: "Vedic", emoji: "🕉️", concepts: ["Yugas", "Karma", "Dharma", "Indra's Net", "Cyclical Time"], desc: "Deep causality. What you sow, the universe remembers." },
  { name: "Zen", emoji: "🧘", concepts: ["Emptiness", "Impermanence", "Non-attachment"], desc: "All forms are temporary. The bush grows and lets go." },
  { name: "Stoic", emoji: "🏛️", concepts: ["Logos", "Fate vs Response", "Virtue under Uncertainty"], desc: "You cannot control the branch. You can control the response." },
  { name: "Christian", emoji: "✝️", concepts: ["Conscience", "Humility", "Moral Accountability", "Redemption"], desc: "Every civilization faces judgment — and the possibility of grace." },
  { name: "Native American", emoji: "🦅", concepts: ["Sacred Interdependence", "Relational World", "Ecological Reciprocity"], desc: "We do not inherit the earth. We borrow it from seven generations ahead." },
  { name: "Greek", emoji: "⚡", concepts: ["Logos", "Tragedy", "Hubris & Nemesis", "Civic Virtue"], desc: "Greatness invites destruction. Wisdom is knowing your limits." },
  { name: "Cosmic (Sagan)", emoji: "🌌", concepts: ["Pale Blue Dot", "Star-stuff", "Awe without Nihilism"], desc: "We are a way for the cosmos to know itself — humbly, briefly, beautifully." },
];

const PhilosophyLayer = () => {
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
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="text-sm font-heading tracking-widest uppercase text-primary">Philosophy Layer</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            The <span className="text-gradient-gold">Synthesis</span> of Wisdom Traditions
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            KarmicBush draws from humanity's deepest philosophical lineages — not to syncretize, but to illuminate shared patterns.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {traditions.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass rounded-2xl p-6 hover:scale-[1.02] transition-transform"
            >
              <div className="text-3xl mb-3">{t.emoji}</div>
              <h3 className="font-display font-bold text-foreground text-lg mb-2">{t.name}</h3>
              <p className="text-sm text-muted-foreground mb-4 italic">{t.desc}</p>
              <div className="flex flex-wrap gap-2">
                {t.concepts.map(c => (
                  <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-muted text-muted-foreground">{c}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PhilosophyLayer;
