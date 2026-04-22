import { motion } from "framer-motion";
import { GitBranch, Plus, MessageSquare, History, BookOpen, Heart, Code2, Globe2, Languages, Microscope, Sparkles, ExternalLink, Star, GitFork, Users } from "lucide-react";

const REPO_URL = "https://github.com/karmicbush/karmicbush";

const tracks = [
  {
    icon: Plus,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
    title: "Add a Civilization",
    desc: "Document a civilization with karmic strengths, structural imbalances, random shocks, and renewal scores.",
    label: "good first issue",
    file: "src/data/civilizations.ts",
  },
  {
    icon: MessageSquare,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    title: "Write a Dual-Lens Reading",
    desc: "Pick a historical event. Write the karmic, bush, and synthesis interpretations — with sources.",
    label: "interpretation",
    file: "src/data/civilizations.ts → eventNodes",
  },
  {
    icon: Microscope,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
    title: "Falsify a Law",
    desc: "Find historical data that contradicts one of the Six Laws. Strong critique strengthens the theory.",
    label: "research",
    file: "docs/critiques/",
  },
  {
    icon: Languages,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    title: "Extend Knowledge Flows",
    desc: "Add nodes and edges to the Knowledge Flow Map — language families, scientific lineages, technologies.",
    label: "data",
    file: "src/components/KnowledgeFlowMap.tsx",
  },
  {
    icon: History,
    color: "text-primary",
    bg: "bg-primary/10",
    border: "border-primary/30",
    title: "Refine the Timeline",
    desc: "Correct dates, add missing events, improve geographic coordinates, expand non-Western coverage.",
    label: "accuracy",
    file: "src/data/civilizations.ts",
  },
  {
    icon: Code2,
    color: "text-accent",
    bg: "bg-accent/10",
    border: "border-accent/30",
    title: "Build a Visualization",
    desc: "Propose a new lens — religion flows, trade routes, climate-civilization correlations, collapse cascades.",
    label: "feature",
    file: "src/components/",
  },
];

const principles = [
  { icon: BookOpen, title: "Cite or it didn't happen", desc: "Every claim links to a source. Wikipedia is a starting point, not an endpoint." },
  { icon: Globe2, title: "Decolonize the dataset", desc: "We actively seek perspectives beyond the Western canon. Indigenous, African, Asian, Pacific voices welcome." },
  { icon: Heart, title: "Steelman before you critique", desc: "Read a civilization in its own terms before judging it through ours." },
  { icon: Sparkles, title: "Beautiful is functional", desc: "Clear data, honest uncertainty, elegant code. The UI is part of the argument." },
];

const ContributeSection = () => {
  return (
    <section id="contribute" className="py-24 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="heading-eyebrow mb-5">
            <GitBranch className="w-3.5 h-3.5" />
            <span>Open Source · MIT</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4 tracking-tight">
            Help Build Humanity's <span className="text-gradient-aurora">Living Memory</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            KarmicBush is a public, collaborative atlas of civilizational intelligence. Historians, scientists, philosophers, designers, and curious minds — every interpretation sharpens the map.
          </p>
        </motion.div>

        {/* Repo stats banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl p-5 md:p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-5"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-kb-ember flex items-center justify-center glow-gold shrink-0">
              <GitBranch className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <div className="font-display font-bold text-foreground">karmicbush / karmicbush</div>
              <div className="text-xs text-muted-foreground font-mono">A probabilistic grammar for civilizational history</div>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg btn-ghost-glass text-sm">
              <Star className="w-4 h-4 text-primary" />
              <span className="font-heading text-foreground">Star</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg btn-ghost-glass text-sm">
              <GitFork className="w-4 h-4 text-accent" />
              <span className="font-heading text-foreground">Fork</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg btn-ghost-glass text-sm">
              <Users className="w-4 h-4 text-foreground" />
              <span className="font-heading text-foreground">Discuss</span>
            </div>
          </div>
        </motion.div>

        {/* Contribution tracks */}
        <div className="mb-6">
          <h3 className="font-heading text-sm tracking-[0.25em] uppercase text-muted-foreground mb-4">Six ways to contribute</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {tracks.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.a
                key={t.title}
                href={REPO_URL + "/issues/new/choose"}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`group glass rounded-2xl p-5 border ${t.border} hover:-translate-y-1 transition-all relative overflow-hidden`}
              >
                <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full ${t.bg} blur-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl ${t.bg} border ${t.border} flex items-center justify-center`}>
                      <Icon className={`w-4 h-4 ${t.color}`} />
                    </div>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${t.bg} ${t.color} border ${t.border}`}>
                      {t.label}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-foreground mb-1.5">{t.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{t.desc}</p>
                  <div className="flex items-center justify-between text-xs">
                    <code className="font-mono text-muted-foreground/70 truncate">{t.file}</code>
                    <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                  </div>
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Principles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 md:p-8 mb-12"
        >
          <h3 className="font-display text-xl text-foreground mb-1">Our Principles</h3>
          <p className="text-sm text-muted-foreground mb-6">The intellectual etiquette of the project.</p>
          <div className="grid sm:grid-cols-2 gap-5">
            {principles.map(p => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-muted/50 border border-border flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-foreground text-sm mb-0.5">{p.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Quickstart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong rounded-2xl p-6 md:p-8 mb-12 font-mono text-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-xl text-foreground font-sans">Quickstart</h3>
            <span className="text-xs font-mono text-muted-foreground">~ 2 minutes</span>
          </div>
          <pre className="text-muted-foreground leading-7 overflow-x-auto">
{`$ git clone ${REPO_URL}.git
$ cd karmicbush
$ bun install            # or: npm install
$ bun run dev            # http://localhost:5173

# add a civilization
$ edit src/data/civilizations.ts
$ git checkout -b civ/your-civilization
$ git commit -am "feat(data): add Nubian civilization"
$ git push origin civ/your-civilization
# open a Pull Request → tag a maintainer`}
          </pre>
        </motion.div>

        {/* CTA row */}
        <div className="grid md:grid-cols-3 gap-4">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-gradient rounded-2xl px-6 py-5 font-heading text-base font-semibold tracking-wide flex items-center justify-center gap-3"
          >
            <GitBranch className="w-5 h-5" />
            Star on GitHub
          </a>
          <a
            href={REPO_URL + "/blob/main/CONTRIBUTING.md"}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-glass rounded-2xl px-6 py-5 font-heading text-base font-semibold tracking-wide text-foreground flex items-center justify-center gap-3"
          >
            <BookOpen className="w-5 h-5" />
            Read CONTRIBUTING.md
          </a>
          <a
            href={REPO_URL + "/discussions"}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-glass rounded-2xl px-6 py-5 font-heading text-base font-semibold tracking-wide text-foreground flex items-center justify-center gap-3"
          >
            <MessageSquare className="w-5 h-5" />
            Join Discussions
          </a>
        </div>

        <p className="text-center text-xs text-muted-foreground/60 mt-8 max-w-xl mx-auto">
          KarmicBush is licensed under MIT. Data and interpretations are released under Creative Commons (CC BY-SA 4.0).
          By contributing you agree to the <a href={REPO_URL + "/blob/main/CODE_OF_CONDUCT.md"} className="underline hover:text-primary">Code of Conduct</a>.
        </p>
      </div>
    </section>
  );
};

export default ContributeSection;
