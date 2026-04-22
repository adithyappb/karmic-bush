const KBFooter = () => {
  return (
    <footer className="border-t border-border py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl font-display font-bold text-foreground mb-4">
          <span className="text-gradient-gold">Karmic</span>Bush
        </h3>
        <p className="text-muted-foreground mb-6 max-w-lg mx-auto italic">
          "Between dharma and randomness lies the shape of civilization."
        </p>
        <p className="text-sm text-muted-foreground mb-8">
          An open-source map of humanity's rise, rupture, and renewal.
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          <a href="#theory" className="hover:text-primary transition-colors">Theory</a>
          <a href="#civilizations" className="hover:text-primary transition-colors">Civilizations</a>
          <a href="https://github.com" className="hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        <div className="mt-8 text-xs text-muted-foreground/50">
          Built with interpretive humility. Not dogma, not propaganda — a living atlas of understanding.
        </div>
      </div>
    </footer>
  );
};

export default KBFooter;
