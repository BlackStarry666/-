
import { MirrorType, MirrorConfig } from './types';

export const MIRROR_CONFIGS: Record<MirrorType, MirrorConfig> = {
  [MirrorType.IRON]: {
    name: 'Ancient Iron (玄铁)',
    description: 'A forged mirror from the warring states. Heavy, dark, and resilient as stone.',
    cssFilter: 'grayscale(0.8) contrast(1.4) brightness(0.7) blur(0.5px)',
    displacementFilter: 'url(#iron-disp)',
    borderColor: 'border-stone-700',
    overlayOpacity: 0.25,
    noiseIntensity: 0.5,
    gradient: 'radial-gradient(circle, transparent 20%, rgba(28, 25, 23, 0.6) 100%)'
  },
  [MirrorType.BRONZE]: {
    name: 'Antique Bronze (青铜)',
    description: 'Ritual bronze with a heavy patina. Reflections flow like ancient oil.',
    cssFilter: 'sepia(0.8) contrast(0.9) brightness(0.85) hue-rotate(-10deg) saturate(1.2)',
    displacementFilter: 'url(#bronze-disp)',
    borderColor: 'border-[#78350f]',
    overlayOpacity: 0.15,
    noiseIntensity: 0.3,
    gradient: 'radial-gradient(circle, transparent 40%, rgba(120, 53, 15, 0.4) 100%)'
  },
  [MirrorType.COPPER]: {
    name: 'Red Copper (红铜)',
    description: 'Warm, radiant copper favored by poets. Glows with a sunset-like intensity.',
    cssFilter: 'sepia(0.7) brightness(1.0) saturate(2.5) hue-rotate(10deg) contrast(1.1)',
    displacementFilter: 'url(#copper-disp)',
    borderColor: 'border-[#92400e]',
    overlayOpacity: 0.12,
    noiseIntensity: 0.2,
    gradient: 'radial-gradient(circle, transparent 30%, rgba(146, 64, 14, 0.3) 100%)'
  },
  [MirrorType.SILVER]: {
    name: 'Pure Silver (白银)',
    description: 'Mirror of the Tang elites. Fluid mercury reflections with sharp clarity.',
    cssFilter: 'grayscale(0.5) contrast(1.3) brightness(1.1) saturate(0.6)',
    displacementFilter: 'url(#silver-disp)',
    borderColor: 'border-slate-400',
    overlayOpacity: 0.08,
    noiseIntensity: 0.1,
    gradient: 'radial-gradient(circle, transparent 50%, rgba(148, 163, 184, 0.2) 100%)'
  },
  [MirrorType.GOLD]: {
    name: 'Imperial Gold (纯金)',
    description: 'Molten sun in a circular frame. For the eyes of the Emperor alone.',
    cssFilter: 'sepia(0.55) brightness(1.2) saturate(2.8) hue-rotate(-5deg) contrast(1.1)',
    displacementFilter: 'url(#gold-disp)',
    borderColor: 'border-amber-500',
    overlayOpacity: 0.05,
    noiseIntensity: 0.05,
    gradient: 'radial-gradient(circle, transparent 40%, rgba(245, 158, 11, 0.2) 100%)'
  },
  [MirrorType.PLATINUM]: {
    name: 'Moon Platinum (白金)',
    description: 'A ethereal mirror forged from celestial metals. Bright, cool, and perfectly smooth.',
    cssFilter: 'brightness(1.25) contrast(1.1) saturate(0.4) hue-rotate(190deg)',
    displacementFilter: 'url(#platinum-disp)',
    borderColor: 'border-stone-300',
    overlayOpacity: 0.1,
    noiseIntensity: 0.1,
    gradient: 'radial-gradient(circle, transparent 40%, rgba(200, 200, 255, 0.2) 100%)'
  },
  [MirrorType.OBSIDIAN]: {
    name: 'Black Obsidian (黑曜石)',
    description: 'A deep volcanic glass mirror. Inky, high-contrast, and mysterious.',
    cssFilter: 'brightness(0.4) contrast(1.9) grayscale(1) invert(0.02)',
    displacementFilter: 'url(#obsidian-disp)',
    borderColor: 'border-stone-900',
    overlayOpacity: 0.3,
    noiseIntensity: 0.4,
    gradient: 'radial-gradient(circle, transparent 10%, rgba(0, 0, 0, 0.7) 100%)'
  },
  [MirrorType.SHINY]: {
    name: 'Celestial Prism (幻彩琉璃)',
    description: 'A prism forged from fallen stars. High-contrast liquid chrome with spectral streaks.',
    cssFilter: 'contrast(1.6) brightness(1.1) saturate(1.4)',
    displacementFilter: 'url(#prism-disp)',
    borderColor: 'border-indigo-400/80',
    overlayOpacity: 0.25,
    noiseIntensity: 0.05,
    gradient: 'radial-gradient(circle, transparent 20%, rgba(99, 102, 241, 0.4) 100%)'
  },
  [MirrorType.CUSTOM]: {
    name: 'Alchemy (炼金)',
    description: 'Forge your own mirror through forbidden arts. Enter your CSS filter formula below.',
    cssFilter: 'hue-rotate(180deg) brightness(1.2)',
    displacementFilter: 'url(#silver-disp)',
    borderColor: 'border-purple-500/50',
    overlayOpacity: 0.1,
    noiseIntensity: 0.1,
    gradient: 'radial-gradient(circle, transparent 40%, rgba(168, 85, 247, 0.2) 100%)'
  }
};
