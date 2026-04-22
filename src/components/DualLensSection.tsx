import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { eventNodes, type EventNode } from "@/data/civilizations";
import { Sun, Zap, Layers } from "lucide-react";

type Lens = "karmic" | "bush" | "synthesis";

const DualLensSection = () => {
  const [selectedEvent, setSelectedEvent] = useState<EventNode>(eventNodes[0]);
  const [lens, setLens] = useState<Lens>("synthesis");

  const lensConfig = {
    karmic: { label: "Karmic View", icon: Sun, color: "text-primary", bg: "bg-primary/10", border: "border-primary/30" },
    bush: { label: "Bush View", icon: Zap, color: "text-accent", bg: "bg-accent/10", border: "border-accent/30" },
    synthesis: { label: "Synthesis", icon: Layers, color: "text-foreground", bg: "bg-muted", border: "border-border" },
  };

  const getText = () => {
    if (lens === "karmic") return selectedEvent.karmicInterpretation;
    if (lens === "bush") return selectedEvent.bushInterpretation;
    return selectedEvent.synthesisInterpretation;
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            <span className="text-gradient-karmic">Dual</span> Interpretation <span className="text-gradient-bush">Mode</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Every event in history can be read through the karmic lens, the bush lens, or their synthesis. Toggle between perspectives.
          </p>
        </motion.div>

        {/* Event selector */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {eventNodes.map(e => (
            <button
              key={e.id}
              onClick={() => setSelectedEvent(e)}
              className={`px-4 py-2 rounded-lg text-sm font-heading transition-all ${
                selectedEvent.id === e.id
                  ? "bg-primary text-primary-foreground"
                  : "glass text-muted-foreground hover:text-foreground"
              }`}
            >
              {e.title}
            </button>
          ))}
        </div>

        {/* Lens toggle */}
        <div className="flex justify-center gap-2 mb-8">
          {(["karmic", "bush", "synthesis"] as Lens[]).map(l => {
            const cfg = lensConfig[l];
            const Icon = cfg.icon;
            return (
              <button
                key={l}
                onClick={() => setLens(l)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-heading transition-all border ${
                  lens === l ? `${cfg.bg} ${cfg.color} ${cfg.border}` : "glass text-muted-foreground"
                }`}
              >
                <Icon className="w-4 h-4" />
                {cfg.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedEvent.id}-${lens}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-2xl p-8 md:p-10"
          >
            <div className="mb-6">
              <h3 className="text-2xl font-display font-bold text-foreground mb-1">{selectedEvent.title}</h3>
              <p className="text-sm text-muted-foreground">{selectedEvent.year} · {selectedEvent.region}</p>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">{selectedEvent.summary}</p>
            <div className={`rounded-xl p-6 border ${lensConfig[lens].bg} ${lensConfig[lens].border}`}>
              <div className="flex items-center gap-2 mb-3">
                {(() => { const Icon = lensConfig[lens].icon; return <Icon className={`w-5 h-5 ${lensConfig[lens].color}`} />; })()}
                <span className={`font-heading font-semibold text-sm uppercase tracking-wider ${lensConfig[lens].color}`}>
                  {lensConfig[lens].label}
                </span>
              </div>
              <p className="text-foreground leading-relaxed">{getText()}</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {selectedEvent.tags.map(t => (
                <span key={t} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground">#{t}</span>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default DualLensSection;
