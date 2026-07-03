"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import DottedMap from "dotted-map";

export interface MapLink {
  start: { lat: number; lng: number; label?: string };
  end: { lat: number; lng: number; label?: string };
}

interface WorldMapProps {
  dots?: MapLink[];
  lineColor?: string;
}

export function WorldMap({
  dots = [],
  lineColor = "#00B4D8",
}: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  
  // DottedMap configuration to compute SVG world dots
  const map = new DottedMap({ height: 100, grid: "diagonal" });
  const points = map.getPoints(); // { x: number; y: number }

  const projectPoint = (lat: number, lng: number) => {
    // Equirectangular projection mapping coordinates to the 200x100 grid of DottedMap
    const x = (lng + 180) * (200 / 360);
    const y = (90 - lat) * (100 / 180);
    return { x, y };
  };

  const createPathString = (start: { x: number; y: number }, end: { x: number; y: number }) => {
    const midX = (start.x + end.x) / 2;
    const midY = (start.y + end.y) / 2 - 15; // Arc height
    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  return (
    <div className="relative w-full h-full overflow-hidden select-none">
      <svg
        ref={svgRef}
        viewBox="0 0 200 100"
        className="w-full h-full opacity-90 dark:opacity-85"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Render background dotted world map (increased visibility for high clarity) */}
        <g className="fill-slate-400/25 dark:fill-slate-700/50">
          {points.map((point: any, i: number) => (
            <circle
              key={`dot-${i}`}
              cx={point.x}
              cy={point.y}
              r={0.45}
            />
          ))}
        </g>

        {/* Render animated connection paths and indicators (bright and clear) */}
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          const path = createPathString(startPoint, endPoint);

          return (
            <g key={`path-group-${i}`}>
              {/* Connection Curve Shadow (Stronger Glow effect) */}
              <motion.path
                d={path}
                stroke={lineColor}
                strokeWidth="1.5"
                strokeOpacity="0.3"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 3.5,
                  delay: i * 0.4,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "loop",
                  repeatDelay: 1.5,
                }}
              />

              {/* Animated Connection Curve (Fully visible solid line) */}
              <motion.path
                d={path}
                stroke={lineColor}
                strokeWidth="0.9"
                strokeOpacity="0.85"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{
                  duration: 3.5,
                  delay: i * 0.4,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "loop",
                  repeatDelay: 1.5,
                }}
              />
              
              {/* Start Location Node */}
              <circle
                cx={startPoint.x}
                cy={startPoint.y}
                r="1.2"
                fill={lineColor}
                opacity="0.95"
              />
              <circle
                cx={startPoint.x}
                cy={startPoint.y}
                r="3"
                fill={lineColor}
                opacity="0.4"
                className="animate-pulse"
              />

              {/* End Location Node */}
              <circle
                cx={endPoint.x}
                cy={endPoint.y}
                r="1.2"
                fill={lineColor}
                opacity="0.95"
              />
              <circle
                cx={endPoint.x}
                cy={endPoint.y}
                r="4"
                fill={lineColor}
                opacity="0.5"
                className="animate-ping"
              />
            </g>
          );
        })}
      </svg>

      {/* Dynamic Overlay Labels with premium high-contrast style */}
      <div className="absolute inset-0 pointer-events-none">
        {dots.map((dot, i) => {
          const startPoint = projectPoint(dot.start.lat, dot.start.lng);
          const endPoint = projectPoint(dot.end.lat, dot.end.lng);
          
          const startXPercent = (startPoint.x / 200) * 100;
          const startYPercent = (startPoint.y / 100) * 100;
          const endXPercent = (endPoint.x / 200) * 100;
          const endYPercent = (endPoint.y / 100) * 100;

          return (
            <div key={`labels-${i}`} style={{ fontSize: "min(1.6vw, 11px)" }}>
              {dot.start.label && (
                <div
                  className="absolute px-2 py-0.5 rounded bg-slate-900/90 text-white border border-slate-700 shadow-md font-sans -translate-x-1/2 -translate-y-full whitespace-nowrap opacity-90"
                  style={{
                    left: `${startXPercent}%`,
                    top: `${startYPercent - 2.5}%`,
                  }}
                >
                  {dot.start.label}
                </div>
              )}
              {dot.end.label && (
                <div
                  className="absolute px-2 py-0.5 rounded bg-[#0F2347] text-[#00B4D8] border border-[#00B4D8] shadow-md font-sans -translate-x-1/2 -translate-y-full whitespace-nowrap opacity-95"
                  style={{
                    left: `${endXPercent}%`,
                    top: `${endYPercent - 2.5}%`,
                  }}
                >
                  {dot.end.label}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
