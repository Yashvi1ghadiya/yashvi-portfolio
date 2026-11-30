import { useEffect, useRef, useState } from 'react';

const WIDTH = 800;
const HEIGHT = 220;
const MAX_POINTS = 80;
const sample = Array.from({ length: 18 }, (_, index) => ({
  x: 70 + index * 39,
  y: 110 + Math.sin(index * 0.8) * 16
}));

function Loop({ point, angle, opacity, sampleLoop = false }) {
  return (
    <g transform={`translate(${point.x} ${point.y}) rotate(${angle})`} opacity={opacity}>
      <ellipse rx="13" ry="7" fill="none" stroke="url(#chain-grad)" strokeWidth="2.2" vectorEffect="non-scaling-stroke" />
      <path d="M-13 0 Q0 9 13 0" fill="none" stroke="url(#chain-grad)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
      {!sampleLoop && <circle cx="0" cy="0" r="1.6" fill="var(--gold)" stroke="none" />}
    </g>
  );
}

export default function LoadingBars() {
  const svgRef = useRef(null);
  const clearTimer = useRef(null);
  const [points, setPoints] = useState([]);

  useEffect(() => () => window.clearTimeout(clearTimer.current), []);

  const toPoint = (event) => {
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * WIDTH,
      y: ((event.clientY - rect.top) / rect.height) * HEIGHT
    };
  };

  const handleMove = (event) => {
    if (!svgRef.current) return;
    window.clearTimeout(clearTimer.current);
    const next = toPoint(event);
    setPoints((current) => {
      const last = current[current.length - 1];
      if (last && Math.hypot(next.x - last.x, next.y - last.y) < 14) return current;
      return [...current.slice(-(MAX_POINTS - 1)), next];
    });
  };

  const handleLeave = () => {
    clearTimer.current = window.setTimeout(() => setPoints([]), 900);
  };

  const angleFor = (index) => {
    const previous = points[index - 1] || points[index];
    const next = points[index + 1] || points[index];
    const angle = (Math.atan2(next.y - previous.y, next.x - previous.x) * 180) / Math.PI;
    return angle + (index % 2 === 0 ? 26 : -26);
  };

  return (
    <div className="trail-section">
      <svg
        ref={svgRef}
        className="chain-canvas"
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        onPointerEnter={() => window.clearTimeout(clearTimer.current)}
        onPointerMove={handleMove}
        onPointerDown={handleMove}
        onPointerLeave={handleLeave}
        aria-label="Move your pointer to draw a crochet chain"
        role="img"
      >
        <defs>
          <linearGradient id="chain-grad" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--clay)" />
            <stop offset="0.5" stopColor="var(--gold)" />
            <stop offset="1" stopColor="var(--sage)" />
          </linearGradient>
        </defs>
        {points.length === 0 ? (
          <g opacity="0.28">
            {sample.map((point, index) => <Loop key={index} point={point} angle={index % 2 === 0 ? 26 : -26} opacity={1} sampleLoop />)}
          </g>
        ) : (
          points.map((point, index) => (
            <Loop key={index} point={point} angle={angleFor(index)} opacity={0.25 + 0.75 * ((index + 1) / points.length)} />
          ))
        )}
      </svg>
      <span className="trail-hint">{points.length ? 'keep going...' : 'move your cursor to crochet a chain'}</span>
    </div>
  );
}
