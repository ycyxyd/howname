"use client";

import { cn } from "@/lib/utils";
import type { HexagramData } from "@/lib/zhouyi/hexagrams-data";

interface HexagramSVGProps {
  hexagram: HexagramData;
  size?: number;
  className?: string;
  animated?: boolean;
  showName?: boolean;
}

export function HexagramSVG({
  hexagram,
  size = 80,
  className,
  animated = false,
  showName = true,
}: HexagramSVGProps) {
  const lineH = size * 0.08;
  const gap   = size * 0.06;
  const totalH = 6 * lineH + 5 * gap;
  const startY = (size - totalH) / 2;
  const w = size * 0.7;
  const x = (size - w) / 2;

  return (
    <div className={cn("flex flex-col items-center", className)}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        aria-label={`${hexagram.name}卦 (${hexagram.pinyin})`}
      >
        {/* Circular glow background */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size * 0.44}
          fill="none"
          stroke="#d4af37"
          strokeWidth="1"
          opacity="0.25"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={size * 0.48}
          fill="none"
          stroke="#c8102e"
          strokeWidth="0.5"
          opacity="0.15"
        />

        {/* Hexagram lines — bottom to top (binary bit 0 = bottom) */}
        {Array.from({ length: 6 }, (_, i) => {
          const yang  = hexagram.binary[i] === "1"; // bit i = line i from bottom
          const y     = startY + (5 - i) * (lineH + gap);
          const delay = animated ? `${i * 0.08}s` : "0s";
          return yang ? (
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height={lineH}
              rx={lineH / 2}
              fill="#1a1a1a"
              style={animated ? { animation: `fadeIn 0.4s ${delay} both` } : undefined}
            />
          ) : (
            <g key={i} style={animated ? { animation: `fadeIn 0.4s ${delay} both` } : undefined}>
              <rect x={x} y={y} width={w * 0.42} height={lineH} rx={lineH / 2} fill="#1a1a1a" />
              <rect x={x + w * 0.58} y={y} width={w * 0.42} height={lineH} rx={lineH / 2} fill="#1a1a1a" />
            </g>
          );
        })}
      </svg>
      {showName && (
        <div className="text-center mt-1">
          <div className="text-xs font-serif font-semibold text-ink-700 tracking-wider">{hexagram.name}卦</div>
          <div className="text-[10px] text-ink-400">{hexagram.pinyin}</div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scaleX(0.5); }
          to   { opacity: 1; transform: scaleX(1); }
        }
      `}</style>
    </div>
  );
}

export function YinYangSVG({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-label="阴阳"
    >
      <circle cx="50" cy="50" r="50" fill="#1a1a1a" />
      <path d="M50,0 A50,50 0 0,1 50,100 A25,25 0 0,1 50,50 A25,25 0 0,0 50,0Z" fill="white" />
      <circle cx="50" cy="25" r="12.5" fill="#1a1a1a" />
      <circle cx="50" cy="75" r="12.5" fill="white" />
      <circle cx="50" cy="25" r="5" fill="white" />
      <circle cx="50" cy="75" r="5" fill="#1a1a1a" />
    </svg>
  );
}

export function ScoreRing({
  score,
  size = 64,
  strokeWidth = 5,
}: {
  score: number;
  size?: number;
  strokeWidth?: number;
}) {
  const r      = (size - strokeWidth * 2) / 2;
  const circ   = 2 * Math.PI * r;
  const offset = circ * (1 - score / 100);
  const color  = score >= 90 ? "#d4af37" : score >= 75 ? "#22c55e" : score >= 60 ? "#f59e0b" : "#6b7280";

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e5e7eb" strokeWidth={strokeWidth} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1s cubic-bezier(0.25, 0.46, 0.45, 0.94)" }}
      />
    </svg>
  );
}
