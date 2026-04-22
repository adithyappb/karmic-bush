import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Play, Pause, RotateCcw } from "lucide-react";
import { worldPolygons } from "@/data/worldMap";

type KnowledgeDomain = "language" | "agriculture" | "writing" | "medicine" | "weaponry" | "technology" | "mathematics" | "navigation";

interface KnowledgeNode {
  id: string;
  name: string;
  x: number;
  y: number;
  era: [number, number];
  color: string;
  domain: KnowledgeDomain;
  desc: string;
}

interface KnowledgeFlow {
  from: string;
  to: string;
  domain: KnowledgeDomain;
  era: [number, number];
  label: string;
}

const DOMAIN_COLORS: Record<KnowledgeDomain, { line: string; particle: string; label: string }> = {
  language:    { line: "rgba(255, 165, 0, 0.25)",  particle: "rgba(255, 165, 0, 0.9)",  label: "Language" },
  agriculture: { line: "rgba(76, 175, 80, 0.25)",  particle: "rgba(76, 175, 80, 0.9)",  label: "Agriculture" },
  writing:     { line: "rgba(78, 205, 196, 0.25)",  particle: "rgba(78, 205, 196, 0.9)",  label: "Writing" },
  medicine:    { line: "rgba(233, 30, 99, 0.25)",   particle: "rgba(233, 30, 99, 0.9)",   label: "Medicine" },
  weaponry:    { line: "rgba(244, 67, 54, 0.25)",   particle: "rgba(244, 67, 54, 0.9)",   label: "Weaponry" },
  technology:  { line: "rgba(33, 150, 243, 0.25)",  particle: "rgba(33, 150, 243, 0.9)",  label: "Technology" },
  mathematics: { line: "rgba(156, 39, 176, 0.25)",  particle: "rgba(156, 39, 176, 0.9)",  label: "Mathematics" },
  navigation:  { line: "rgba(0, 188, 212, 0.25)",   particle: "rgba(0, 188, 212, 0.9)",   label: "Navigation" },
};

// Coordinates via Mercator projection from real lat/lon
const NODES: KnowledgeNode[] = [
  // === LANGUAGE NODES ===
  // Proto-Indo-European — Pontic Steppe (~47°N, 40°E)
  { id: "pie", name: "Proto-Indo-European", x: 0.6111, y: 0.3509, era: [-4500, -2500], color: "#FF9800", domain: "language", desc: "Reconstructed ancestor of Indo-European languages" },
  // Sanskrit — Gandhara/Punjab (~32°N, 74°E)
  { id: "sanskrit", name: "Sanskrit", x: 0.7056, y: 0.4013, era: [-1500, 500], color: "#FFB74D", domain: "language", desc: "Sacred & scholarly language of ancient India" },
  // Old Persian — Persepolis (~30°N, 53°E)
  { id: "old-persian", name: "Old Persian", x: 0.6472, y: 0.4128, era: [-600, -300], color: "#FFA726", domain: "language", desc: "Language of the Achaemenid Empire" },
  // Ancient Greek — Athens (~38°N, 24°E)
  { id: "greek-lang", name: "Ancient Greek", x: 0.5667, y: 0.3858, era: [-800, 300], color: "#FF8F00", domain: "language", desc: "Foundation of Western literary & philosophical tradition" },
  // Latin — Rome (~42°N, 12.5°E)
  { id: "latin", name: "Latin", x: 0.5347, y: 0.3716, era: [-600, 800], color: "#E65100", domain: "language", desc: "Lingua franca of the Roman world" },
  // Proto-Germanic — Scandinavia (~58°N, 15°E)
  { id: "proto-germanic", name: "Proto-Germanic", x: 0.5417, y: 0.3100, era: [-500, 200], color: "#FB8C00", domain: "language", desc: "Ancestor of English, German, Norse, Dutch" },
  // Classical Arabic — Mecca/Medina (~24°N, 40°E)
  { id: "arabic", name: "Classical Arabic", x: 0.6111, y: 0.4375, era: [500, 2026], color: "#F57C00", domain: "language", desc: "Language of the Quran & Islamic Golden Age" },
  // Classical Chinese — Xi'an (~34°N, 109°E)
  { id: "chinese-lang", name: "Classical Chinese", x: 0.8028, y: 0.3985, era: [-1300, 1900], color: "#EF6C00", domain: "language", desc: "Literary language across East Asia for millennia" },
  // Tamil — Madurai (~10°N, 78°E)
  { id: "tamil", name: "Tamil (Dravidian)", x: 0.7167, y: 0.4722, era: [-500, 2026], color: "#FF6D00", domain: "language", desc: "One of the oldest living classical languages" },
  // Hindi/Urdu — Delhi (~29°N, 77°E)
  { id: "hindi", name: "Hindi-Urdu", x: 0.7139, y: 0.4170, era: [1200, 2026], color: "#FFB300", domain: "language", desc: "Evolved from Shauraseni Prakrit, influenced by Persian & Arabic" },
  // English — London (~51.5°N, 0°W)
  { id: "english", name: "English", x: 0.5000, y: 0.3300, era: [500, 2026], color: "#FFC107", domain: "language", desc: "From Anglo-Saxon to global lingua franca" },
  // Japanese — Kyoto (~35°N, 136°E)
  { id: "japanese-lang", name: "Japanese", x: 0.8778, y: 0.3961, era: [-300, 2026], color: "#FFAB00", domain: "language", desc: "Adopted Chinese characters, created kana syllabaries" },

  // === WRITING NODES ===
  // Cuneiform — Uruk (~31°N, 45°E)
  { id: "cuneiform", name: "Cuneiform", x: 0.6250, y: 0.4060, era: [-3400, -100], color: "#4ECDC4", domain: "writing", desc: "World's first writing system (Sumer)" },
  // Hieroglyphs — Thebes (~26°N, 33°E)
  { id: "hieroglyphs", name: "Hieroglyphs", x: 0.5917, y: 0.4240, era: [-3200, 400], color: "#26A69A", domain: "writing", desc: "Sacred writing of ancient Egypt" },
  // Indus script — Mohenjo-daro (~27°N, 68°E)
  { id: "indus-script", name: "Indus Script", x: 0.6889, y: 0.4211, era: [-2600, -1800], color: "#00897B", domain: "writing", desc: "Undeciphered script of the Indus Valley" },
  // Phoenician — Byblos (~34°N, 35.6°E)
  { id: "phoenician", name: "Phoenician Alphabet", x: 0.5989, y: 0.3985, era: [-1050, -150], color: "#00BCD4", domain: "writing", desc: "First widely-used alphabet, ancestor of Greek, Latin, Arabic, Hebrew" },
  // Chinese oracle bones — Anyang (~36°N, 114°E)
  { id: "oracle-bones", name: "Chinese Characters", x: 0.8167, y: 0.3900, era: [-1200, 2026], color: "#0097A7", domain: "writing", desc: "Oracle bones → modern Chinese characters" },
  // Brahmi — Ashoka (~26°N, 83°E)
  { id: "brahmi", name: "Brahmi Script", x: 0.7306, y: 0.4240, era: [-300, 500], color: "#009688", domain: "writing", desc: "Ancestor of Devanagari, Thai, Tibetan, and most South/SE Asian scripts" },
  // Printing — Hangzhou (~30°N, 120°E)
  { id: "printing", name: "Printing (Movable Type)", x: 0.8333, y: 0.4128, era: [1040, 2026], color: "#80CBC4", domain: "writing", desc: "Bi Sheng's invention → Gutenberg → mass literacy" },

  // === AGRICULTURE NODES ===
  // Fertile Crescent — (~35°N, 40°E)
  { id: "fertile-crescent", name: "Neolithic Farming", x: 0.6111, y: 0.3961, era: [-10000, -5000], color: "#4CAF50", domain: "agriculture", desc: "Wheat, barley, sheep, goats — first farming revolution" },
  // Rice — Yangtze (~30°N, 112°E)
  { id: "rice", name: "Rice Cultivation", x: 0.8111, y: 0.4128, era: [-9000, 2026], color: "#66BB6A", domain: "agriculture", desc: "Yangtze Delta rice paddies fed billions" },
  // Maize — Oaxaca (~17°N, -96°E)
  { id: "maize", name: "Maize Domestication", x: 0.2333, y: 0.4514, era: [-7000, 2026], color: "#81C784", domain: "agriculture", desc: "Teosinte → maize, foundation of Mesoamerican civilization" },
  // Potato — Andes (~ -15°S, -70°W)
  { id: "potato", name: "Potato Domestication", x: 0.3056, y: 0.5400, era: [-5000, 2026], color: "#A5D6A7", domain: "agriculture", desc: "Andean staple that later transformed Europe" },
  // Green Revolution — Punjab (~31°N, 75°E)
  { id: "green-rev", name: "Green Revolution", x: 0.7083, y: 0.4060, era: [1960, 2026], color: "#43A047", domain: "agriculture", desc: "Borlaug's high-yield varieties fed the developing world" },

  // === MEDICINE NODES ===
  // Egyptian medicine — Memphis (~30°N, 31°E)
  { id: "egypt-med", name: "Egyptian Medicine", x: 0.5861, y: 0.4128, era: [-2600, -300], color: "#E91E63", domain: "medicine", desc: "Edwin Smith papyrus — first surgical treatise" },
  // Ayurveda — Varanasi (~25°N, 83°E)
  { id: "ayurveda", name: "Ayurveda", x: 0.7306, y: 0.4300, era: [-1500, 2026], color: "#F06292", domain: "medicine", desc: "Charaka & Sushruta — surgery, pharmacology, holistic health" },
  // Greek medicine — Kos (~37°N, 27°E)
  { id: "hippocrates", name: "Greek Medicine", x: 0.5750, y: 0.3858, era: [-460, 200], color: "#EC407A", domain: "medicine", desc: "Hippocratic oath, rational diagnosis" },
  // Islamic medicine — Baghdad (~33°N, 44°E)
  { id: "islamic-med", name: "Islamic Medicine", x: 0.6222, y: 0.4018, era: [800, 1300], color: "#AD1457", domain: "medicine", desc: "Ibn Sina's Canon — encyclopedic medical knowledge" },
  // TCM — Beijing (~40°N, 116°E)
  { id: "tcm", name: "Chinese Medicine (TCM)", x: 0.8222, y: 0.3780, era: [-2000, 2026], color: "#C2185B", domain: "medicine", desc: "Acupuncture, herbal medicine, Huangdi Neijing" },
  // Modern medicine — Europe
  { id: "modern-med", name: "Modern Medicine", x: 0.5065, y: 0.3440, era: [1600, 2026], color: "#D81B60", domain: "medicine", desc: "Germ theory, antibiotics, vaccines, surgery" },

  // === WEAPONRY / MILITARY TECH ===
  // Bronze weapons — Mesopotamia (~33°N, 44°E)
  { id: "bronze-weapons", name: "Bronze Age Weapons", x: 0.6222, y: 0.4018, era: [-3300, -1200], color: "#F44336", domain: "weaponry", desc: "Bronze swords, chariots, composite bows" },
  // Iron — Hittites/Anatolia (~40°N, 33°E)
  { id: "iron-weapons", name: "Iron Age Revolution", x: 0.5917, y: 0.3780, era: [-1200, -200], color: "#E53935", domain: "weaponry", desc: "Hittite iron smelting transformed warfare" },
  // Gunpowder — China (~34°N, 109°E)
  { id: "gunpowder", name: "Gunpowder", x: 0.8028, y: 0.3985, era: [850, 1300], color: "#D32F2F", domain: "weaponry", desc: "Tang Dynasty alchemists → fire arrows → cannons" },
  // Gunpowder reaches Europe — (~48°N, 2°E)
  { id: "gunpowder-eu", name: "Firearms (Europe)", x: 0.5056, y: 0.3440, era: [1300, 2026], color: "#C62828", domain: "weaponry", desc: "Cannons → muskets → rifles → world domination" },
  // Nuclear — Los Alamos (~36°N, -106°W)
  { id: "nuclear", name: "Nuclear Weapons", x: 0.2056, y: 0.3900, era: [1945, 2026], color: "#B71C1C", domain: "weaponry", desc: "Manhattan Project — civilization-ending capability" },

  // === TECHNOLOGY ===
  // Wheel — Mesopotamia (~33°N, 44°E)
  { id: "wheel", name: "The Wheel", x: 0.6222, y: 0.4100, era: [-3500, -2000], color: "#2196F3", domain: "technology", desc: "Pottery wheel → cart wheel → revolutionized transport" },
  // Compass — China (~34°N, 109°E)
  { id: "compass", name: "Magnetic Compass", x: 0.8028, y: 0.4050, era: [200, 1200], color: "#1976D2", domain: "technology", desc: "Han Dynasty lodestone → Song navigation compass" },
  // Paper — China (~34°N, 109°E)
  { id: "paper", name: "Papermaking", x: 0.8100, y: 0.3920, era: [-200, 800], color: "#1565C0", domain: "technology", desc: "Cai Lun's paper → spread via Silk Road" },
  // Steam Engine — England (~53°N, -1°W)
  { id: "steam", name: "Steam Engine", x: 0.4972, y: 0.3240, era: [1712, 1900], color: "#0D47A1", domain: "technology", desc: "Newcomen → Watt → Industrial Revolution" },
  // Electricity — USA/Europe
  { id: "electricity", name: "Electricity", x: 0.2860, y: 0.3825, era: [1880, 2026], color: "#1E88E5", domain: "technology", desc: "Edison, Tesla — electrified civilization" },
  // Internet — USA (~37°N, -122°W)
  { id: "internet", name: "Internet / AI", x: 0.2611, y: 0.3858, era: [1969, 2026], color: "#42A5F5", domain: "technology", desc: "ARPANET → WWW → smartphones → AI" },

  // === MATHEMATICS ===
  // Babylonian math — (~31°N, 45°E)
  { id: "babylon-math", name: "Babylonian Mathematics", x: 0.6250, y: 0.4060, era: [-2000, -500], color: "#9C27B0", domain: "mathematics", desc: "Base-60, Pythagorean triples, quadratics" },
  // Indian math — Ujjain (~23°N, 76°E)
  { id: "indian-math", name: "Indian Mathematics", x: 0.7111, y: 0.4375, era: [-500, 1400], color: "#AB47BC", domain: "mathematics", desc: "Zero, decimal system, Aryabhata, Brahmagupta, Madhava" },
  // Greek math — Alexandria (~31°N, 30°E)
  { id: "greek-math", name: "Greek Mathematics", x: 0.5833, y: 0.4060, era: [-600, 300], color: "#7B1FA2", domain: "mathematics", desc: "Euclid, Archimedes, proof-based geometry" },
  // Islamic math — Baghdad
  { id: "islamic-math", name: "Islamic Mathematics", x: 0.6222, y: 0.4018, era: [750, 1300], color: "#8E24AA", domain: "mathematics", desc: "Al-Khwarizmi (algebra), al-Kashi, algorithms" },
  // European math — Europe
  { id: "euro-math", name: "European Mathematics", x: 0.5065, y: 0.3440, era: [1500, 2026], color: "#6A1B9A", domain: "mathematics", desc: "Calculus (Newton/Leibniz), statistics, computation" },

  // === NAVIGATION ===
  // Polynesian — (~-15°S, 180°E → approx x)
  { id: "polynesian", name: "Polynesian Navigation", x: 0.9500, y: 0.5400, era: [-1500, 1200], color: "#00BCD4", domain: "navigation", desc: "Star wayfinding across the Pacific — no instruments" },
  // Chinese — Zheng He (~32°N, 119°E)
  { id: "zheng-he", name: "Zheng He Voyages", x: 0.8306, y: 0.4013, era: [1405, 1433], color: "#0097A7", domain: "navigation", desc: "Massive treasure fleets across Indian Ocean" },
  // Portuguese — Lisbon (~38.7°N, -9.1°W)
  { id: "portuguese", name: "Age of Exploration", x: 0.4747, y: 0.3870, era: [1415, 1600], color: "#00838F", domain: "navigation", desc: "Da Gama, Magellan — ocean routes to Asia & Americas" },
];

const FLOWS: KnowledgeFlow[] = [
  // === LANGUAGE EVOLUTION ===
  { from: "pie", to: "sanskrit", domain: "language", era: [-3000, -1500], label: "PIE → Indo-Aryan branch" },
  { from: "pie", to: "old-persian", domain: "language", era: [-2500, -600], label: "PIE → Iranian branch" },
  { from: "pie", to: "greek-lang", domain: "language", era: [-2500, -800], label: "PIE → Hellenic branch" },
  { from: "pie", to: "latin", domain: "language", era: [-2500, -600], label: "PIE → Italic branch" },
  { from: "pie", to: "proto-germanic", domain: "language", era: [-2500, -500], label: "PIE → Germanic branch" },
  { from: "sanskrit", to: "hindi", domain: "language", era: [-500, 1200], label: "Sanskrit → Prakrits → Hindi-Urdu" },
  { from: "proto-germanic", to: "english", domain: "language", era: [200, 800], label: "Anglo-Saxon → Old English" },
  { from: "latin", to: "english", domain: "language", era: [1066, 1400], label: "Norman French (Latin) influence on English" },
  { from: "arabic", to: "hindi", domain: "language", era: [1000, 1500], label: "Persian/Arabic loanwords → Urdu" },
  { from: "chinese-lang", to: "japanese-lang", domain: "language", era: [-100, 800], label: "Chinese characters → kanji adoption" },
  { from: "old-persian", to: "arabic", domain: "language", era: [600, 900], label: "Persian literary influence on Arabic" },

  // === WRITING SPREAD ===
  { from: "cuneiform", to: "hieroglyphs", domain: "writing", era: [-3200, -2500], label: "Concept diffusion (debated)" },
  { from: "hieroglyphs", to: "phoenician", domain: "writing", era: [-1500, -1050], label: "Proto-Sinaitic → Phoenician alphabet" },
  { from: "phoenician", to: "greek-lang", domain: "writing", era: [-800, -600], label: "Phoenician → Greek alphabet" },
  { from: "greek-lang", to: "latin", domain: "writing", era: [-700, -500], label: "Greek → Latin alphabet" },
  { from: "phoenician", to: "arabic", domain: "writing", era: [-800, 500], label: "Phoenician → Aramaic → Arabic script" },
  { from: "phoenician", to: "brahmi", domain: "writing", era: [-800, -300], label: "Phoenician → Aramaic → Brahmi (debated)" },
  { from: "brahmi", to: "tamil", domain: "writing", era: [-200, 300], label: "Brahmi → Tamil-Brahmi → Tamil script" },
  { from: "oracle-bones", to: "chinese-lang", domain: "writing", era: [-1200, -200], label: "Oracle bone script evolution" },
  { from: "printing", to: "gunpowder-eu", domain: "writing", era: [1440, 1600], label: "Gutenberg adapts movable type" },

  // === AGRICULTURE ===
  { from: "fertile-crescent", to: "egypt-med", domain: "agriculture", era: [-8000, -5000], label: "Farming spreads to Nile Valley" },
  { from: "fertile-crescent", to: "indus-script", domain: "agriculture", era: [-7000, -3000], label: "Wheat & barley reach Indus Valley" },
  { from: "fertile-crescent", to: "pie", domain: "agriculture", era: [-6000, -4000], label: "Agriculture reaches Pontic Steppe" },
  { from: "rice", to: "chinese-lang", domain: "agriculture", era: [-5000, -2000], label: "Rice paddy culture expands across China" },
  { from: "maize", to: "potato", domain: "agriculture", era: [-3000, -1000], label: "Mesoamerican-Andean crop exchange" },
  { from: "potato", to: "modern-med", domain: "agriculture", era: [1570, 1800], label: "Potato reaches Europe — population boom" },

  // === MEDICINE ===
  { from: "egypt-med", to: "hippocrates", domain: "medicine", era: [-600, -400], label: "Egyptian medical knowledge → Greece" },
  { from: "hippocrates", to: "islamic-med", domain: "medicine", era: [750, 1000], label: "Galen/Hippocrates translated in Baghdad" },
  { from: "ayurveda", to: "islamic-med", domain: "medicine", era: [800, 1100], label: "Sushruta's surgery → Islamic medicine" },
  { from: "islamic-med", to: "modern-med", domain: "medicine", era: [1100, 1500], label: "Ibn Sina's Canon reaches European universities" },
  { from: "tcm", to: "modern-med", domain: "medicine", era: [1600, 1900], label: "TCM concepts (variolation → vaccination)" },

  // === WEAPONRY ===
  { from: "bronze-weapons", to: "iron-weapons", domain: "weaponry", era: [-1500, -1000], label: "Bronze Age → Iron Age transition" },
  { from: "gunpowder", to: "gunpowder-eu", domain: "weaponry", era: [1200, 1400], label: "Gunpowder travels via Silk Road & Mongols" },
  { from: "gunpowder-eu", to: "nuclear", domain: "weaponry", era: [1900, 1945], label: "Industrial warfare → nuclear physics" },

  // === TECHNOLOGY ===
  { from: "wheel", to: "bronze-weapons", domain: "technology", era: [-3000, -2000], label: "Wheel → war chariots" },
  { from: "paper", to: "printing", domain: "technology", era: [100, 1040], label: "Papermaking enables printing" },
  { from: "compass", to: "portuguese", domain: "technology", era: [1100, 1400], label: "Chinese compass → European navigation" },
  { from: "steam", to: "electricity", domain: "technology", era: [1800, 1900], label: "Steam power → electrical generators" },
  { from: "electricity", to: "internet", domain: "technology", era: [1940, 1970], label: "Electrical computing → ARPANET → Internet" },

  // === MATHEMATICS ===
  { from: "babylon-math", to: "greek-math", domain: "mathematics", era: [-600, -300], label: "Babylonian astronomy/math → Greek geometry" },
  { from: "indian-math", to: "islamic-math", domain: "mathematics", era: [700, 1000], label: "Zero & decimals → House of Wisdom" },
  { from: "greek-math", to: "islamic-math", domain: "mathematics", era: [750, 1100], label: "Greek texts translated in Baghdad" },
  { from: "islamic-math", to: "euro-math", domain: "mathematics", era: [1100, 1500], label: "Algebra, algorithms reach Europe via Iberia" },
  { from: "indian-math", to: "euro-math", domain: "mathematics", era: [1200, 1600], label: "Fibonacci brings Indian-Arabic numerals" },

  // === NAVIGATION ===
  { from: "compass", to: "zheng-he", domain: "navigation", era: [1100, 1405], label: "Magnetic compass enables ocean voyages" },
  { from: "zheng-he", to: "portuguese", domain: "navigation", era: [1400, 1500], label: "Knowledge of Indian Ocean routes" },
];

const ERAS = [
  { label: "Neolithic", range: [-10000, -3500] },
  { label: "Ancient", range: [-3500, -800] },
  { label: "Classical", range: [-800, 500] },
  { label: "Medieval", range: [500, 1400] },
  { label: "Early Modern", range: [1400, 1800] },
  { label: "Modern", range: [1800, 2026] },
];

const DOMAIN_LIST: KnowledgeDomain[] = ["language", "writing", "agriculture", "medicine", "weaponry", "technology", "mathematics", "navigation"];

const KnowledgeFlowMap = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const [currentYear, setCurrentYear] = useState(-10000);
  const [playing, setPlaying] = useState(true);
  const [hoveredNode, setHoveredNode] = useState<KnowledgeNode | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [activeDomains, setActiveDomains] = useState<Set<KnowledgeDomain>>(new Set(DOMAIN_LIST));
  const yearRef = useRef(-10000);
  const speedRef = useRef(1);
  const particlesRef = useRef<{ x: number; y: number; tx: number; ty: number; progress: number; speed: number; color: string }[]>([]);

  const isActive = useCallback((era: [number, number], year: number) => year >= era[0] && year <= era[1], []);

  const toggleDomain = (d: KnowledgeDomain) => {
    setActiveDomains(prev => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d); else next.add(d);
      return next;
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const animate = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      if (playing) {
        yearRef.current += 15 * speedRef.current;
        if (yearRef.current > 2026) yearRef.current = -10000;
        setCurrentYear(Math.round(yearRef.current));
      }

      ctx.clearRect(0, 0, w, h);

      // Background
      const bgGrad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.6);
      bgGrad.addColorStop(0, "rgba(10, 15, 30, 1)");
      bgGrad.addColorStop(0.5, "rgba(6, 10, 25, 1)");
      bgGrad.addColorStop(1, "rgba(3, 5, 12, 1)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = "rgba(60, 80, 120, 0.05)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 24; i++) {
        ctx.beginPath(); ctx.moveTo(0, (i / 24) * h); ctx.lineTo(w, (i / 24) * h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo((i / 24) * w, 0); ctx.lineTo((i / 24) * w, h); ctx.stroke();
      }

      // World map
      ctx.fillStyle = "rgba(30, 35, 55, 0.3)";
      ctx.strokeStyle = "rgba(70, 80, 110, 0.15)";
      ctx.lineWidth = 0.5;
      worldPolygons.forEach(country => {
        country.forEach(polygon => {
          ctx.beginPath();
          polygon.forEach((pt, i) => {
            const px = pt[0] * w, py = pt[1] * h;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          });
          ctx.closePath(); ctx.fill(); ctx.stroke();
        });
      });

      const year = yearRef.current;
      const domains = activeDomains;

      // Draw flows
      FLOWS.forEach(flow => {
        if (!domains.has(flow.domain)) return;
        if (!isActive(flow.era, year)) return;
        const fromNode = NODES.find(n => n.id === flow.from);
        const toNode = NODES.find(n => n.id === flow.to);
        if (!fromNode || !toNode) return;

        const fx = fromNode.x * w, fy = fromNode.y * h;
        const tx = toNode.x * w, ty = toNode.y * h;
        const mx = (fx + tx) / 2, my = (fy + ty) / 2 - 25;

        const dc = DOMAIN_COLORS[flow.domain];
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.quadraticCurveTo(mx, my, tx, ty);
        ctx.strokeStyle = dc.line;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        if (Math.random() < 0.04) {
          particlesRef.current.push({
            x: fx, y: fy, tx, ty,
            progress: 0, speed: 0.004 + Math.random() * 0.006,
            color: dc.particle,
          });
        }
      });

      // Particles
      particlesRef.current = particlesRef.current.filter(p => p.progress < 1);
      particlesRef.current.forEach(p => {
        p.progress += p.speed;
        const t = p.progress;
        const mx = (p.x + p.tx) / 2, my = (p.y + p.ty) / 2 - 25;
        const px = (1 - t) * (1 - t) * p.x + 2 * (1 - t) * t * mx + t * t * p.tx;
        const py = (1 - t) * (1 - t) * p.y + 2 * (1 - t) * t * my + t * t * p.ty;
        ctx.beginPath();
        ctx.arc(px, py, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        const grd = ctx.createRadialGradient(px, py, 0, px, py, 10);
        grd.addColorStop(0, p.color);
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.fillRect(px - 10, py - 10, 20, 20);
      });

      // Draw nodes
      NODES.forEach(node => {
        if (!domains.has(node.domain)) return;
        if (!isActive(node.era, year)) return;
        const nx = node.x * w, ny = node.y * h;
        const r = 7;

        // Glow
        const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, r * 3);
        glow.addColorStop(0, node.color + "50");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(nx - r * 3, ny - r * 3, r * 6, r * 6);

        // Core dot
        ctx.beginPath();
        ctx.arc(nx, ny, r * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        // Label
        ctx.font = "500 9px 'Rajdhani', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(200, 190, 170, 0.75)";
        ctx.fillText(node.name, nx, ny + r + 11);
      });

      // Era label
      const eraLabel = ERAS.find(e => year >= e.range[0] && year <= e.range[1])?.label || "";
      ctx.font = "300 12px 'Space Grotesk', sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(200, 190, 170, 0.35)";
      ctx.fillText(eraLabel.toUpperCase(), 16, h - 16);

      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => { cancelAnimationFrame(animRef.current); window.removeEventListener("resize", resize); };
  }, [playing, isActive, activeDomains]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.parentElement?.getBoundingClientRect();
    if (!rect) return;
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    const found = NODES.find(n => {
      if (!activeDomains.has(n.domain) || !isActive(n.era, yearRef.current)) return false;
      return Math.sqrt((n.x - mx) ** 2 + (n.y - my) ** 2) < 0.025;
    });
    setHoveredNode(found || null);
  };

  const formatYear = (y: number) => y < 0 ? `${Math.abs(y)} BCE` : `${y} CE`;

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    const year = -10000 + pct * 12026;
    yearRef.current = year;
    setCurrentYear(Math.round(year));
  };

  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-accent" />
            <span className="text-sm font-heading tracking-widest uppercase text-accent">Knowledge Flow Map</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            The <span className="text-gradient-teal">Rivers of Knowledge</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trace how languages evolved from Proto-Indo-European, how writing systems branched, how gunpowder traveled from China to Europe, how zero moved from India to the world — the knowledge DNA of civilization.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden border border-border glass"
        >
          {/* Domain filter chips */}
          <div className="px-4 py-3 border-b border-border flex flex-wrap gap-2 items-center">
            <span className="text-[10px] uppercase tracking-wider text-muted-foreground mr-2 font-heading">Filter:</span>
            {DOMAIN_LIST.map(d => {
              const active = activeDomains.has(d);
              const dc = DOMAIN_COLORS[d];
              return (
                <button
                  key={d}
                  onClick={() => toggleDomain(d)}
                  className="px-3 py-1 rounded-full text-[11px] font-heading transition-all border"
                  style={{
                    background: active ? dc.particle.replace("0.9", "0.15") : "transparent",
                    borderColor: active ? dc.particle.replace("0.9", "0.4") : "rgba(100,100,120,0.2)",
                    color: active ? dc.particle.replace("0.9", "1") : "rgba(150,150,160,0.5)",
                  }}
                >
                  {dc.label}
                </button>
              );
            })}
          </div>

          {/* Canvas */}
          <div
            className="relative w-full"
            style={{ height: "clamp(400px, 55vw, 650px)" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredNode(null)}
          >
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

            <AnimatePresence>
              {hoveredNode && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute z-20 pointer-events-none glass-gold rounded-xl px-4 py-3 max-w-[220px]"
                  style={{
                    left: Math.min(mousePos.x + 16, (canvasRef.current?.parentElement?.getBoundingClientRect().width || 600) - 230),
                    top: mousePos.y - 10,
                  }}
                >
                  <p className="font-display font-bold text-sm" style={{ color: hoveredNode.color }}>{hoveredNode.name}</p>
                  <p className="text-xs text-muted-foreground">{formatYear(hoveredNode.era[0])} – {formatYear(hoveredNode.era[1])}</p>
                  <p className="text-[10px] uppercase tracking-wider mt-1 font-heading" style={{ color: DOMAIN_COLORS[hoveredNode.domain].particle }}>{DOMAIN_COLORS[hoveredNode.domain].label}</p>
                  <p className="text-xs text-foreground/70 mt-1 italic">{hoveredNode.desc}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Year */}
            <div className="absolute top-4 right-4 z-10">
              <div className="glass-gold rounded-xl px-5 py-3 text-center">
                <p className="text-xs text-muted-foreground font-heading uppercase tracking-wider">Year</p>
                <p className="text-2xl font-display font-bold text-accent">{formatYear(currentYear)}</p>
              </div>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 z-10 glass rounded-lg px-3 py-2">
              <div className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-[10px] text-muted-foreground">
                {DOMAIN_LIST.map(d => (
                  <span key={d} className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full" style={{ background: DOMAIN_COLORS[d].particle }} />
                    {DOMAIN_COLORS[d].label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="px-4 py-4 border-t border-border">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setPlaying(!playing)}
                className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center text-accent hover:bg-accent/20 transition-colors"
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => { yearRef.current = -10000; setCurrentYear(-10000); }}
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <div className="flex-1 relative" onClick={handleTimelineClick}>
                <div className="h-2 rounded-full bg-muted cursor-pointer relative overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{
                      width: `${((currentYear + 10000) / 12026) * 100}%`,
                      background: "linear-gradient(90deg, hsl(175 60% 40%), hsl(265 40% 50%))",
                    }}
                  />
                </div>
                <div className="flex justify-between mt-1.5">
                  {ERAS.map(e => (
                    <span key={e.label} className="text-[9px] text-muted-foreground/50">{e.label}</span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-1">
                {[0.5, 1, 2, 4].map(s => (
                  <button
                    key={s}
                    onClick={() => { speedRef.current = s; }}
                    className={`px-2 py-1 rounded text-[10px] font-heading transition-colors ${
                      speedRef.current === s ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {s}x
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default KnowledgeFlowMap;
