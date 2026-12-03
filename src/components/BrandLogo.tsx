interface BrandLogoProps {
  className?: string;
}

/**
 * Official uploaded Appetite Restaurant logo rendered at natural proportions.
 */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <div className="inline-flex items-center p-[2px] rounded-[11px] bg-gradient-to-br from-[#FFFDF8]/80 via-[#FFE4BE]/50 to-[#C8192B]/70 shadow-[0_8px_24px_rgba(24,3,7,0.45)] transition-shadow duration-200 hover:shadow-[0_10px_28px_rgba(200,25,43,0.42)] shrink-0">
      <img
        src="/assets/aistudio/photo_5802992599701328746_y_ab95a74b.jpg"
        alt="Appetite Restaurant"
        width={892}
        height={960}
        loading="eager"
        decoding="sync"
        referrerPolicy="no-referrer"
        className={`h-11 sm:h-[58px] w-auto object-contain rounded-[9px] brightness-[1.06] contrast-[1.05] saturate-[1.06] select-none ${className}`}
      />
    </div>
  );
}
