import React from 'react';

export interface HandPointerOffset {
  /** Normalized -1..1 horizontal pointer position */
  nx: number;
  /** Normalized -1..1 vertical pointer position */
  ny: number;
  active: boolean;
}

interface InteractiveHeroHandProps {
  pointer: HandPointerOffset;
}

/**
 * Clean UHD transparent-cutout hand harmonized with the Obsidian + Silver + Royal Cobalt palette:
 * - Solid opaque metallic bionic arm & human fingers
 * - Subtle Royal Cobalt ambient glow behind the palm matching the MF logo star (#2563eb)
 * - Gentle idle wrist-anchored breathing + subtle hover movement
 */
export const InteractiveHeroHand: React.FC<InteractiveHeroHandProps> = ({ pointer }) => {
  const tx = pointer.active ? pointer.nx * 7 : 0;
  const ty = pointer.active ? pointer.ny * 5 : 0;
  const rotZ = pointer.active ? -pointer.ny * 1.15 + pointer.nx * 0.65 : 0;

  return (
    <div
      className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden flex items-end justify-end pb-24 sm:pb-28 lg:pb-24 xl:pb-28"
      aria-hidden="true"
    >
      {/* Subtle Royal Cobalt ambient aura harmonized with the MF logo star */}
      <div
        className={`absolute right-[6%] lg:right-[10%] bottom-[30%] w-[280px] sm:w-[380px] lg:w-[500px] h-[280px] sm:h-[380px] lg:h-[500px] rounded-full blur-[120px] transition-opacity duration-700 animate-hand-aura ${
          pointer.active
            ? 'bg-blue-600/22 opacity-85'
            : 'bg-blue-600/14 opacity-60'
        }`}
      />

      {/* Crisp solid UHD cutout hand anchored cleanly to the right edge */}
      <div
        className="relative w-[370px] sm:w-[480px] lg:w-[560px] xl:w-[660px] 2xl:w-[780px] -mr-2 sm:-mr-3 lg:-mr-4 transition-transform duration-500 ease-out will-change-transform"
        style={{
          transformOrigin: '94% 92%',
          transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rotZ}deg)`,
        }}
      >
        <div className="w-full animate-hand-breathe">
          <img
            src="/images/hero-hand-cutout.png?v=uhd2"
            alt=""
            draggable={false}
            className="w-full h-auto block object-contain drop-shadow-[0_0_26px_rgba(37,99,235,0.22)]"
          />
        </div>
      </div>
    </div>
  );
};
