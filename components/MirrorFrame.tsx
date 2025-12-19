
import React from 'react';
import { MirrorType } from '../types';
import { MIRROR_CONFIGS } from '../constants';

interface MirrorFrameProps {
  type: MirrorType;
  children: React.ReactNode;
}

const MirrorFrame: React.FC<MirrorFrameProps> = ({ type, children }) => {
  const config = MIRROR_CONFIGS[type];
  const isShiny = type === MirrorType.SHINY;

  return (
    <div className="relative flex items-center justify-center w-full max-w-4xl aspect-square p-8 md:p-12 group">
      {/* Decorative Outer Border */}
      <div className={`absolute inset-0 rounded-full border-8 ${config.borderColor} opacity-80 shadow-2xl transition-all duration-700 ${isShiny ? 'shadow-[0_0_50px_rgba(129,140,248,0.5)] border-indigo-400/50' : ''}`}>
        {/* Ancient Ornaments */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <svg width="100%" height="100%" viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <pattern id="ornament" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M10 0 L20 10 L10 20 L0 10 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#ornament)" />
          </svg>
        </div>
      </div>

      {/* Main Mirror Circle */}
      <div className={`relative w-full h-full rounded-full overflow-hidden border-4 ${config.borderColor} bg-stone-900 shadow-inner group-hover:scale-[1.01] transition-transform duration-1000`}>
        {/* Video Source */}
        {children}
        
        {/* SHINY LAYERS (Prism Mode) */}
        {isShiny && (
          <div className="absolute inset-0 pointer-events-none">
            {/* Iridescent Base */}
            <div className="absolute inset-0 spectral-base opacity-20" />
            
            {/* The Light Streaks (Shiny Button Style) */}
            <div className="light-streak" />
            <div className="light-streak" style={{ animationDelay: '1s', opacity: 0.3 }} />
            <div className="light-streak" style={{ animationDelay: '2.5s', height: '120px', filter: 'blur(30px)' }} />
            
            {/* Machined Texture (Micro Grain) */}
            <div className="absolute inset-0 opacity-[0.08] bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay" />
            
            {/* Inner Glow Rim */}
            <div className="absolute inset-0 rounded-full border-[10px] border-indigo-200/10 blur-[2px] mix-blend-screen" />
          </div>
        )}

        {/* Traditional Molten Overlays (Non-Shiny styles) */}
        {!isShiny && (
          <div 
            className="absolute inset-0 pointer-events-none mix-blend-screen overflow-hidden" 
            style={{ background: config.gradient, opacity: config.overlayOpacity + 0.2 }}
          >
            <div className="absolute inset-0 shimmer-bar h-full w-[200%] opacity-40" />
          </div>
        )}
        
        {/* Shared Surface Imperfections (Dust/Grain) */}
        <div className={`absolute inset-0 pointer-events-none ${isShiny ? 'opacity-10' : 'opacity-40'} bg-[url('https://www.transparenttextures.com/patterns/dust.png')] mix-blend-multiply`} />
        
        {/* Deep Vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_120px_rgba(0,0,0,0.95)] pointer-events-none" />
        
        {/* Convex Reflection Highlight */}
        <div className={`absolute top-10 left-10 w-48 h-48 ${isShiny ? 'bg-white/20 blur-[60px]' : 'bg-white/10 blur-[80px]'} rounded-full pointer-events-none`} />
      </div>

      {/* Frame Stand/Base */}
      <div className={`absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-8 rounded-t-full border-t-4 border-x-4 ${config.borderColor} opacity-60 bg-stone-800 -z-10 shadow-2xl`} />
    </div>
  );
};

export default MirrorFrame;
