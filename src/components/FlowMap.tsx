import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Globe, Play, Pause, RotateCcw } from "lucide-react";
import { worldPolygons } from "@/data/worldMap";

interface CivNode {
  id: string;
  name: string;
  x: number; // longitude-mapped
  y: number; // latitude-mapped
  era: [number, number]; // start/end year
  color: string;
  glowColor: string;
  radius: number;
  desc: string;
}

interface FlowLine {
  from: string;
  to: string;
  type: "trade" | "knowledge" | "conquest" | "religion" | "migration";
  era: [number, number];
  label: string;
}

// All coordinates computed via Mercator projection from real lat/lon
const CIVS: CivNode[] = [
  // Indus Valley — Mohenjo-daro (27.3°N, 68.1°E)
  { id: "indus", name: "Indus Valley", x: 0.6892, y: 0.4211, era: [-3300, -1300], color: "#D4A24E", glowColor: "#D4A24E", radius: 16, desc: "Urban planning · Trade · Drainage" },
  // Sumer — Ur (30.96°N, 46.1°E)
  { id: "sumer", name: "Sumer / Mesopotamia", x: 0.6281, y: 0.4095, era: [-4500, -539], color: "#C47A3A", glowColor: "#C47A3A", radius: 16, desc: "Writing · Law · Agriculture" },
  // Egypt — Thebes/Luxor (25.7°N, 32.6°E)
  { id: "egypt", name: "Ancient Egypt", x: 0.5906, y: 0.4261, era: [-3100, -30], color: "#E8C547", glowColor: "#E8C547", radius: 16, desc: "Monuments · Ma'at · Nile" },
  // China — Anyang/Xi'an (34.3°N, 108.9°E)
  { id: "china", name: "China", x: 0.8025, y: 0.3985, era: [-1600, 2026], color: "#E05454", glowColor: "#E05454", radius: 18, desc: "Continuity · Harmony · Invention" },
  // Greece — Athens (37.97°N, 23.72°E)
  { id: "greece", name: "Greece", x: 0.5659, y: 0.3858, era: [-800, -146], color: "#4ECDC4", glowColor: "#4ECDC4", radius: 15, desc: "Logos · Democracy · Inquiry" },
  // Rome — (41.9°N, 12.5°E)
  { id: "rome", name: "Rome", x: 0.5347, y: 0.3716, era: [-753, 476], color: "#A45A52", glowColor: "#A45A52", radius: 16, desc: "Law · Engineering · Empire" },
  // Persia — Persepolis (29.93°N, 52.89°E)
  { id: "persia", name: "Persia", x: 0.6469, y: 0.4128, era: [-550, 651], color: "#9B59B6", glowColor: "#9B59B6", radius: 15, desc: "Tolerance · Roads · Zoroaster" },
  // Islamic Golden Age — Baghdad (33.3°N, 44.4°E)
  { id: "islamic", name: "Islamic Golden Age", x: 0.6233, y: 0.4018, era: [750, 1258], color: "#2ECC71", glowColor: "#2ECC71", radius: 16, desc: "Knowledge · Algebra · Synthesis" },
  // Maya — Tikal (17.22°N, -89.62°E)
  { id: "maya", name: "Maya", x: 0.2511, y: 0.4514, era: [-2000, 1500], color: "#1ABC9C", glowColor: "#1ABC9C", radius: 13, desc: "Astronomy · Zero · Calendar" },
  // Aztec — Tenochtitlan/Mexico City (19.43°N, -99.13°E)
  { id: "aztec", name: "Aztec", x: 0.2246, y: 0.4450, era: [1325, 1521], color: "#E67E22", glowColor: "#E67E22", radius: 13, desc: "Chinampas · Sun · Tribute" },
  // Inca — Cusco (-13.52°S, -71.97°W)
  { id: "inca", name: "Inca", x: 0.3001, y: 0.5379, era: [1438, 1533], color: "#F39C12", glowColor: "#F39C12", radius: 13, desc: "Roads · Quipu · Reciprocity" },
  // Japan — Kyoto (35.01°N, 135.77°E)
  { id: "japan", name: "Japan", x: 0.8771, y: 0.3961, era: [300, 2026], color: "#FF6B81", glowColor: "#FF6B81", radius: 14, desc: "Beauty · Zen · Renewal" },
  // West African Empires — Timbuktu (16.77°N, -3°W)
  { id: "africa-w", name: "W. African Empires", x: 0.4917, y: 0.4527, era: [300, 1600], color: "#E67E22", glowColor: "#E67E22", radius: 14, desc: "Gold · Griots · Scholarship" },
  // Axum — (14.13°N, 38.72°E)
  { id: "axum", name: "Axum", x: 0.6076, y: 0.4603, era: [100, 940], color: "#D35400", glowColor: "#D35400", radius: 12, desc: "Trade · Christianity · Stelae" },
  // Byzantine — Constantinople (41.01°N, 28.98°E)
  { id: "byzantine", name: "Byzantine", x: 0.5805, y: 0.3749, era: [330, 1453], color: "#8E44AD", glowColor: "#8E44AD", radius: 15, desc: "Icons · Law · Preservation" },
  // Mongol — Karakorum (47.2°N, 102.83°E)
  { id: "mongol", name: "Mongol Empire", x: 0.7856, y: 0.3509, era: [1206, 1368], color: "#7F8C8D", glowColor: "#95A5A6", radius: 16, desc: "Speed · Connection · Chaos" },
  // Khmer — Angkor (13.41°N, 103.87°E)
  { id: "khmer", name: "Khmer Empire", x: 0.7885, y: 0.4624, era: [800, 1431], color: "#16A085", glowColor: "#16A085", radius: 13, desc: "Angkor · Water · Synthesis" },
  // Haudenosaunee — upstate NY (~43°N, -75°W)
  { id: "haudenosaunee", name: "Haudenosaunee", x: 0.2917, y: 0.3650, era: [1142, 2026], color: "#27AE60", glowColor: "#27AE60", radius: 12, desc: "Peace · Democracy · Seven Gen." },
  // Modern Europe — Paris (48.86°N, 2.35°E)
  { id: "europe", name: "Modern Europe", x: 0.5065, y: 0.3440, era: [1500, 2026], color: "#3498DB", glowColor: "#3498DB", radius: 16, desc: "Science · Industry · Rights" },
  // USA — Washington DC (38.9°N, -77.04°W)
  { id: "usa", name: "United States", x: 0.2860, y: 0.3825, era: [1776, 2026], color: "#5DADE2", glowColor: "#5DADE2", radius: 16, desc: "Innovation · Liberty · Tension" },
  // Modern India — Delhi (28.61°N, 77.21°E)
  { id: "india-mod", name: "Modern India", x: 0.7145, y: 0.4170, era: [1947, 2026], color: "#F1C40F", glowColor: "#F1C40F", radius: 15, desc: "Democracy · Tech · Heritage" },
];

const FLOWS: FlowLine[] = [
  // Ancient trade & knowledge
  { from: "indus", to: "sumer", type: "trade", era: [-2600, -1900], label: "Indus-Mesopotamia maritime trade" },
  { from: "sumer", to: "egypt", type: "knowledge", era: [-3000, -1000], label: "Writing systems & agriculture" },
  { from: "egypt", to: "greece", type: "knowledge", era: [-700, -300], label: "Mathematics & philosophy" },
  { from: "greece", to: "rome", type: "knowledge", era: [-300, 100], label: "Greek philosophy & art to Rome" },
  { from: "persia", to: "greece", type: "conquest", era: [-490, -479], label: "Greco-Persian Wars" },
  // Buddhism & religion spread
  { from: "indus", to: "china", type: "religion", era: [-200, 800], label: "Buddhism via Silk Road" },
  { from: "china", to: "japan", type: "knowledge", era: [200, 900], label: "Buddhism, writing, technology" },
  { from: "china", to: "khmer", type: "religion", era: [100, 800], label: "Buddhism & trade" },
  { from: "indus", to: "khmer", type: "religion", era: [100, 600], label: "Hinduism & Buddhism" },
  // Islamic Golden Age connections
  { from: "persia", to: "islamic", type: "knowledge", era: [650, 1000], label: "Administrative & cultural heritage" },
  { from: "greece", to: "islamic", type: "knowledge", era: [750, 1100], label: "Translation of Greek texts" },
  { from: "indus", to: "islamic", type: "knowledge", era: [700, 1200], label: "Indian mathematics (zero, numerals)" },
  { from: "islamic", to: "europe", type: "knowledge", era: [1000, 1400], label: "Science, algebra, medicine via Iberia" },
  { from: "africa-w", to: "islamic", type: "trade", era: [700, 1400], label: "Trans-Saharan gold & salt" },
  // Rome → Byzantine → Europe continuity
  { from: "rome", to: "byzantine", type: "knowledge", era: [300, 600], label: "Eastern Roman continuity" },
  { from: "byzantine", to: "europe", type: "knowledge", era: [800, 1453], label: "Classical knowledge preservation" },
  { from: "rome", to: "europe", type: "knowledge", era: [400, 1500], label: "Legal & cultural legacy" },
  // Mongol disruption
  { from: "mongol", to: "china", type: "conquest", era: [1206, 1279], label: "Yuan Dynasty conquest" },
  { from: "mongol", to: "islamic", type: "conquest", era: [1220, 1258], label: "Sack of Baghdad" },
  { from: "mongol", to: "persia", type: "conquest", era: [1220, 1260], label: "Ilkhanate establishment" },
  { from: "china", to: "mongol", type: "trade", era: [200, 1400], label: "Silk Road exchange" },
  // Colonial era
  { from: "europe", to: "usa", type: "migration", era: [1600, 1900], label: "Colonial settlement" },
  { from: "europe", to: "india-mod", type: "conquest", era: [1600, 1947], label: "British colonial rule" },
  { from: "europe", to: "africa-w", type: "conquest", era: [1500, 1900], label: "Atlantic slave trade & colonialism" },
  { from: "europe", to: "aztec", type: "conquest", era: [1519, 1521], label: "Spanish conquest" },
  { from: "europe", to: "inca", type: "conquest", era: [1532, 1572], label: "Spanish conquest" },
  // Axum connections
  { from: "axum", to: "rome", type: "trade", era: [100, 400], label: "Red Sea trade with Rome" },
  { from: "axum", to: "indus", type: "trade", era: [100, 600], label: "Indian Ocean trade" },
  // Modern connections
  { from: "usa", to: "japan", type: "trade", era: [1853, 2026], label: "Perry opening & exchange" },
  { from: "haudenosaunee", to: "usa", type: "knowledge", era: [1744, 1800], label: "Influence on US governance" },
];

const ERAS = [
  { label: "Ancient", range: [-4500, -800] },
  { label: "Axial Age", range: [-800, -200] },
  { label: "Classical", range: [-200, 500] },
  { label: "Medieval", range: [500, 1400] },
  { label: "Early Modern", range: [1400, 1800] },
  { label: "Modern", range: [1800, 2026] },
];


const FlowMap = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const [currentYear, setCurrentYear] = useState(-3500);
  const [playing, setPlaying] = useState(true);
  const [hoveredCiv, setHoveredCiv] = useState<CivNode | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const yearRef = useRef(-3500);
  const speedRef = useRef(1);
  const particlesRef = useRef<{ x: number; y: number; tx: number; ty: number; progress: number; speed: number; color: string }[]>([]);

  const getCanvasCoords = useCallback((node: CivNode, w: number, h: number) => {
    return { x: node.x * w, y: node.y * h };
  }, []);

  const isActive = useCallback((era: [number, number], year: number) => {
    return year >= era[0] && year <= era[1];
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width = rect.width * (window.devicePixelRatio || 1);
      canvas.height = rect.height * (window.devicePixelRatio || 1);
      canvas.style.width = rect.width + "px";
      canvas.style.height = rect.height + "px";
      ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const drawMap = (w: number, h: number, year: number) => {
      ctx.clearRect(0, 0, w, h);

      // Background gradient
      const bgGrad = ctx.createRadialGradient(w/2, h/2, 0, w/2, h/2, w*0.6);
      bgGrad.addColorStop(0, "rgba(20, 15, 40, 1)");
      bgGrad.addColorStop(0.5, "rgba(12, 10, 30, 1)");
      bgGrad.addColorStop(1, "rgba(6, 5, 15, 1)");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      // Grid lines (latitude/longitude feel)
      ctx.strokeStyle = "rgba(100, 100, 150, 0.06)";
      ctx.lineWidth = 0.5;
      for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        ctx.moveTo(0, (i / 20) * h);
        ctx.lineTo(w, (i / 20) * h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo((i / 20) * w, 0);
        ctx.lineTo((i / 20) * w, h);
        ctx.stroke();
      }

      // Draw real world map
      ctx.fillStyle = "rgba(45, 40, 70, 0.35)";
      ctx.strokeStyle = "rgba(100, 90, 140, 0.2)";
      ctx.lineWidth = 0.5;
      worldPolygons.forEach(country => {
        country.forEach(polygon => {
          ctx.beginPath();
          polygon.forEach((pt, i) => {
            const px = pt[0] * w;
            const py = pt[1] * h;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          });
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        });
      });

      // Draw flows
      FLOWS.forEach(flow => {
        if (!isActive(flow.era, year)) return;
        const fromNode = CIVS.find(c => c.id === flow.from);
        const toNode = CIVS.find(c => c.id === flow.to);
        if (!fromNode || !toNode) return;
        if (!isActive(fromNode.era, year) || !isActive(toNode.era, year)) return;

        const from = getCanvasCoords(fromNode, w, h);
        const to = getCanvasCoords(toNode, w, h);

        // Curved flow line
        const midX = (from.x + to.x) / 2;
        const midY = (from.y + to.y) / 2 - 30;

        const typeColors: Record<string, string> = {
          trade: "rgba(241, 196, 15, 0.2)",
          knowledge: "rgba(78, 205, 196, 0.25)",
          conquest: "rgba(231, 76, 60, 0.2)",
          religion: "rgba(155, 89, 182, 0.2)",
          migration: "rgba(52, 152, 219, 0.2)",
        };

        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.quadraticCurveTo(midX, midY, to.x, to.y);
        ctx.strokeStyle = typeColors[flow.type] || "rgba(255,255,255,0.1)";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Spawn particles along flow
        if (Math.random() < 0.03) {
          const pColor = typeColors[flow.type]?.replace("0.2", "0.9") || "rgba(255,255,255,0.8)";
          particlesRef.current.push({
            x: from.x, y: from.y,
            tx: to.x, ty: to.y,
            progress: 0,
            speed: 0.003 + Math.random() * 0.005,
            color: pColor,
          });
        }
      });

      // Update and draw particles
      particlesRef.current = particlesRef.current.filter(p => p.progress < 1);
      particlesRef.current.forEach(p => {
        p.progress += p.speed;
        const t = p.progress;
        const midX = (p.x + p.tx) / 2;
        const midY = (p.y + p.ty) / 2 - 30;
        const px = (1-t)*(1-t)*p.x + 2*(1-t)*t*midX + t*t*p.tx;
        const py = (1-t)*(1-t)*p.y + 2*(1-t)*t*midY + t*t*p.ty;

        ctx.beginPath();
        ctx.arc(px, py, 2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Particle trail
        const grd = ctx.createRadialGradient(px, py, 0, px, py, 8);
        grd.addColorStop(0, p.color);
        grd.addColorStop(1, "transparent");
        ctx.fillStyle = grd;
        ctx.fillRect(px - 8, py - 8, 16, 16);
      });

      // Draw civilization nodes
      CIVS.forEach(civ => {
        if (!isActive(civ.era, year)) return;
        const pos = getCanvasCoords(civ, w, h);

        // How far into its era (0 to 1)
        const eraProgress = Math.min(1, Math.max(0, (year - civ.era[0]) / (civ.era[1] - civ.era[0])));
        // Golden age = middle third
        const isGolden = eraProgress > 0.2 && eraProgress < 0.7;
        const pulseScale = isGolden ? 1.3 : 0.8 + eraProgress * 0.4;
        const r = civ.radius * pulseScale;

        // Outer glow
        const glow = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, r * 3);
        glow.addColorStop(0, civ.glowColor + "40");
        glow.addColorStop(0.5, civ.glowColor + "15");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(pos.x - r * 3, pos.y - r * 3, r * 6, r * 6);

        // Core
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r * 0.6, 0, Math.PI * 2);
        const coreGrad = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, r * 0.6);
        coreGrad.addColorStop(0, civ.color + "FF");
        coreGrad.addColorStop(0.7, civ.color + "AA");
        coreGrad.addColorStop(1, civ.color + "44");
        ctx.fillStyle = coreGrad;
        ctx.fill();

        // Pulse ring for golden age
        if (isGolden) {
          const time = Date.now() * 0.002;
          const pulseR = r * (1 + 0.3 * Math.sin(time + civ.x * 10));
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = civ.color + "40";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Label
        ctx.font = "600 10px 'Rajdhani', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = "rgba(212, 190, 140, 0.85)";
        ctx.fillText(civ.name, pos.x, pos.y + r + 14);
      });

      // Era label
      const eraLabel = ERAS.find(e => year >= e.range[0] && year <= e.range[1])?.label || "";
      ctx.font = "300 12px 'Space Grotesk', sans-serif";
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(212, 190, 140, 0.4)";
      ctx.fillText(eraLabel.toUpperCase(), 16, h - 16);
    };

    const animate = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;

      if (playing) {
        yearRef.current += 8 * speedRef.current;
        if (yearRef.current > 2026) yearRef.current = -3500;
        setCurrentYear(Math.round(yearRef.current));
      }

      drawMap(w, h, yearRef.current);
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [playing, getCanvasCoords, isActive]);

  // Handle mouse for hover
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = canvasRef.current?.parentElement?.getBoundingClientRect();
    if (!rect) return;
    const mx = (e.clientX - rect.left) / rect.width;
    const my = (e.clientY - rect.top) / rect.height;
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

    const found = CIVS.find(c => {
      if (!isActive(c.era, yearRef.current)) return false;
      const dx = c.x - mx;
      const dy = c.y - my;
      return Math.sqrt(dx * dx + dy * dy) < 0.035;
    });
    setHoveredCiv(found || null);
  };

  const formatYear = (y: number) => y < 0 ? `${Math.abs(y)} BCE` : `${y} CE`;

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    const year = -3500 + pct * 5526;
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
            <Globe className="w-5 h-5 text-primary" />
            <span className="text-sm font-heading tracking-widest uppercase text-primary">History Flow Map</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            The <span className="text-gradient-gold">Ebbs & Flows</span> of Civilizations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Watch civilizations rise, connect, exchange, and fade across millennia. Trade routes, knowledge transfers, conquests, and migrations — the living bush of human history.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl overflow-hidden border border-border glass"
        >
          {/* Canvas */}
          <div
            className="relative w-full"
            style={{ height: "clamp(400px, 55vw, 650px)" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => setHoveredCiv(null)}
          >
            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

            {/* Hover tooltip */}
            <AnimatePresence>
              {hoveredCiv && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="absolute z-20 pointer-events-none glass-gold rounded-xl px-4 py-3"
                  style={{
                    left: Math.min(mousePos.x + 16, (canvasRef.current?.parentElement?.getBoundingClientRect().width || 600) - 200),
                    top: mousePos.y - 10,
                  }}
                >
                  <p className="font-display font-bold text-primary text-sm">{hoveredCiv.name}</p>
                  <p className="text-xs text-muted-foreground">{formatYear(hoveredCiv.era[0])} – {formatYear(hoveredCiv.era[1])}</p>
                  <p className="text-xs text-foreground/70 mt-1 italic">{hoveredCiv.desc}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Year display */}
            <div className="absolute top-4 right-4 z-10">
              <div className="glass-gold rounded-xl px-5 py-3 text-center">
                <p className="text-xs text-muted-foreground font-heading uppercase tracking-wider">Year</p>
                <p className="text-2xl font-display font-bold text-primary">{formatYear(currentYear)}</p>
              </div>
            </div>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 z-10 glass rounded-lg px-3 py-2">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] text-muted-foreground">
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 rounded" style={{ background: "rgba(241,196,15,0.8)" }} /> Trade</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 rounded" style={{ background: "rgba(78,205,196,0.8)" }} /> Knowledge</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 rounded" style={{ background: "rgba(231,76,60,0.8)" }} /> Conquest</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 rounded" style={{ background: "rgba(155,89,182,0.8)" }} /> Religion</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 rounded" style={{ background: "rgba(52,152,219,0.8)" }} /> Migration</span>
              </div>
            </div>
          </div>

          {/* Timeline scrubber */}
          <div className="px-4 py-4 border-t border-border">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setPlaying(!playing)}
                className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
              <button
                onClick={() => { yearRef.current = -3500; setCurrentYear(-3500); }}
                className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              {/* Timeline bar */}
              <div className="flex-1 relative" onClick={handleTimelineClick}>
                <div className="h-2 rounded-full bg-muted cursor-pointer relative overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{
                      width: `${((currentYear + 3500) / 5526) * 100}%`,
                      background: "linear-gradient(90deg, hsl(42 85% 55%), hsl(175 60% 40%))",
                    }}
                  />
                </div>
                {/* Era markers */}
                <div className="flex justify-between mt-1.5">
                  {ERAS.map(e => (
                    <span key={e.label} className="text-[9px] text-muted-foreground/50">{e.label}</span>
                  ))}
                </div>
              </div>

              {/* Speed control */}
              <div className="flex items-center gap-1">
                {[0.5, 1, 2, 4].map(s => (
                  <button
                    key={s}
                    onClick={() => { speedRef.current = s; }}
                    className={`px-2 py-1 rounded text-[10px] font-heading transition-colors ${
                      speedRef.current === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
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

export default FlowMap;
