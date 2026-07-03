"use client";
import madarLogo from "@/imports/Gemini_Generated_Image_8wg6ux8wg6ux8wg6.png";
export { madarLogo };
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";

interface MadarLogoProps {
  size?: number;
  showWordmark?: boolean;
  wordmarkColor?: string;
  className?: string;
}

export function MadarLogo({ size = 40, showWordmark = false, wordmarkColor = "#0F2347", className = "" }: MadarLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <ImageWithFallback
        src={typeof madarLogo === 'string' ? madarLogo : (madarLogo as any).src}
        alt="MADAR مدار"
        style={{ width: size, height: size, objectFit: "contain", flexShrink: 0 }}
      />
      {showWordmark && (
        <div style={{ lineHeight: 1 }}>
          <div style={{ fontWeight: 900, fontSize: `${Math.round(size * 0.38)}px`, color: wordmarkColor, letterSpacing: "-0.03em" }}>
            MADAR | مدار
          </div>
          <div style={{ fontSize: `${Math.round(size * 0.2)}px`, color: "#00B4D8", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "2px" }}>
            AI Career Intelligence
          </div>
        </div>
      )}
    </div>
  );
}
