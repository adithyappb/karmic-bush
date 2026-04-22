import { useEffect, useRef } from "react";

const BushVisualization = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const paths = svg.querySelectorAll("path");
    paths.forEach((p, i) => {
      const len = p.getTotalLength();
      p.style.strokeDasharray = `${len}`;
      p.style.strokeDashoffset = `${len}`;
      p.style.animation = `bush-grow ${2 + i * 0.3}s ease-out ${i * 0.15}s forwards`;
    });
  }, []);

  const branches = [
    "M 250 450 Q 250 350 220 280 Q 190 210 160 150",
    "M 250 450 Q 260 340 280 270 Q 300 200 340 140",
    "M 250 450 Q 240 360 200 300 Q 160 240 120 200",
    "M 250 450 Q 270 350 310 290 Q 350 230 380 170",
    "M 250 450 Q 245 380 230 320 Q 215 260 190 190",
    "M 250 450 Q 255 370 270 310 Q 285 250 310 200",
    "M 250 450 Q 250 400 240 350 Q 230 300 200 250",
    "M 250 450 Q 250 390 260 340 Q 270 290 300 240",
    "M 160 150 Q 140 120 110 90",
    "M 160 150 Q 170 110 180 80",
    "M 340 140 Q 360 110 390 90",
    "M 340 140 Q 330 100 310 70",
    "M 120 200 Q 90 180 60 160",
    "M 380 170 Q 400 140 420 110",
    "M 190 190 Q 170 160 140 130",
    "M 310 200 Q 330 170 360 140",
  ];

  return (
    <svg ref={svgRef} viewBox="0 0 500 500" className="w-[500px] h-[500px] max-w-full">
      {/* Root glow */}
      <circle cx="250" cy="450" r="8" fill="hsl(42, 85%, 55%)" opacity="0.6">
        <animate attributeName="r" values="6;10;6" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite" />
      </circle>
      {branches.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={i < 8 ? "hsl(42, 85%, 55%)" : "hsl(175, 60%, 40%)"}
          strokeWidth={i < 8 ? 2 : 1.5}
          opacity={0.6}
          strokeLinecap="round"
        />
      ))}
      {/* Node dots */}
      {[
        [160, 150], [340, 140], [120, 200], [380, 170], [190, 190], [310, 200],
        [110, 90], [180, 80], [390, 90], [310, 70], [60, 160], [420, 110], [140, 130], [360, 140],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={3} fill={i % 2 === 0 ? "hsl(42, 85%, 55%)" : "hsl(175, 60%, 40%)"} opacity={0.7}>
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
        </circle>
      ))}
    </svg>
  );
};

export default BushVisualization;
