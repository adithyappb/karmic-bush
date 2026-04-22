import { type Civilization } from "@/data/civilizations";
import { Shield, AlertTriangle, Zap, BookOpen, Leaf, Eye, Users, RotateCcw } from "lucide-react";

interface Props {
  civilization: Civilization;
}

const CivilizationCard = ({ civilization: c }: Props) => {
  const scores = [
    { label: "Trust", value: c.trustScore, icon: Users },
    { label: "Openness", value: c.opennessScore, icon: Eye },
    { label: "Ecology", value: c.ecologyScore, icon: Leaf },
    { label: "Renewal", value: c.renewalPotential, icon: RotateCcw },
  ];

  return (
    <div className="glass rounded-2xl p-8 space-y-6">
      <div>
        <h3 className="text-2xl font-display font-bold text-primary">{c.name}</h3>
        <p className="text-sm text-muted-foreground">{c.region} · {c.eraStart} – {c.eraEnd}</p>
      </div>
      <p className="text-muted-foreground leading-relaxed">{c.description}</p>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-4 h-4 text-primary" />
            <h4 className="font-heading font-semibold text-foreground text-sm uppercase tracking-wider">Dharmic Strengths</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {c.strengths.map(s => (
              <span key={s} className="text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">{s}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-kb-ember" />
            <h4 className="font-heading font-semibold text-foreground text-sm uppercase tracking-wider">Internal Imbalances</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {c.imbalances.map(s => (
              <span key={s} className="text-xs px-3 py-1 rounded-full bg-kb-ember/10 text-kb-ember border border-kb-ember/20">{s}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-accent" />
            <h4 className="font-heading font-semibold text-foreground text-sm uppercase tracking-wider">Random Shocks</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {c.randomShocks.map(s => (
              <span key={s} className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">{s}</span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-foreground" />
            <h4 className="font-heading font-semibold text-foreground text-sm uppercase tracking-wider">Philosophies</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {c.philosophies.map(s => (
              <span key={s} className="text-xs px-3 py-1 rounded-full bg-muted text-muted-foreground border border-border">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 pt-4 border-t border-border">
        {scores.map(({ label, value, icon: Icon }) => (
          <div key={label} className="text-center">
            <Icon className="w-4 h-4 mx-auto mb-1 text-muted-foreground" />
            <div className="text-2xl font-heading font-bold text-foreground">{value}</div>
            <div className="text-xs text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CivilizationCard;
