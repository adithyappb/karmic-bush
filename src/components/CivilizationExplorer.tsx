import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { civilizations, type Civilization } from "@/data/civilizations";
import CivilizationCard from "./CivilizationCard";
import { Globe, ChevronRight } from "lucide-react";

const CivilizationExplorer = () => {
  const [selected, setSelected] = useState<Civilization | null>(null);

  return (
    <section id="civilizations" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Globe className="w-5 h-5 text-primary" />
            <span className="text-sm font-heading tracking-widest uppercase text-primary">Civilization Explorer</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            Navigate the <span className="text-gradient-gold">Flow of Civilizations</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Click any civilization to explore its karmic strengths, structural imbalances, random shocks, and renewal potential.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {civilizations.map((civ, i) => (
            <motion.button
              key={civ.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(selected?.id === civ.id ? null : civ)}
              className={`glass rounded-xl p-5 text-left transition-all hover:scale-[1.02] group ${
                selected?.id === civ.id ? "ring-2 ring-primary glow-gold" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display font-semibold text-foreground text-sm">{civ.name}</h3>
                <ChevronRight className={`w-4 h-4 text-muted-foreground transition-transform ${selected?.id === civ.id ? "rotate-90" : ""}`} />
              </div>
              <p className="text-xs text-muted-foreground">{civ.region} · {civ.eraStart} – {civ.eraEnd}</p>
              <div className="flex gap-1 mt-3">
                {["Trust", "Open", "Eco", "Renew"].map((label, j) => (
                  <div key={label} className="flex-1">
                    <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${[civ.trustScore, civ.opennessScore, civ.ecologyScore, civ.renewalPotential][j] * 10}%` }}
                      />
                    </div>
                    <p className="text-[9px] text-muted-foreground mt-1">{label}</p>
                  </div>
                ))}
              </div>
            </motion.button>
          ))}
        </div>

        <AnimatePresence>
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4 }}
              className="overflow-hidden"
            >
              <CivilizationCard civilization={selected} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default CivilizationExplorer;
