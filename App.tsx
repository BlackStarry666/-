
import React, { useState, useCallback } from 'react';
import { MirrorType, OracleResponse } from './types';
import { MIRROR_CONFIGS } from './constants';
import MirrorFrame from './components/MirrorFrame';
import CameraPreview from './components/CameraPreview';
import { getOracleReading } from './services/geminiService';

const App: React.FC = () => {
  const [mirrorType, setMirrorType] = useState<MirrorType>(MirrorType.BRONZE);
  const [customFilter, setCustomFilter] = useState('hue-rotate(180deg) brightness(1.2)');
  const [isOracleLoading, setIsOracleLoading] = useState(false);
  const [oracleResult, setOracleResult] = useState<OracleResponse | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);

  const handleCapture = useCallback(async (base64: string) => {
    setIsCapturing(false);
    setIsOracleLoading(true);
    setOracleResult(null);

    try {
      const result = await getOracleReading(base64, mirrorType);
      setOracleResult(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsOracleLoading(false);
    }
  }, [mirrorType]);

  const triggerOracle = () => {
    if (isOracleLoading) return;
    setIsCapturing(true);
  };

  const config = MIRROR_CONFIGS[mirrorType];

  const getLabel = (type: MirrorType) => {
    switch (type) {
      case MirrorType.IRON: return 'Iron';
      case MirrorType.BRONZE: return 'Bronze';
      case MirrorType.COPPER: return 'Copper';
      case MirrorType.SILVER: return 'Silver';
      case MirrorType.GOLD: return 'Gold';
      case MirrorType.PLATINUM: return 'Platinum';
      case MirrorType.OBSIDIAN: return 'Obsidian';
      case MirrorType.SHINY: return 'Celestial';
      case MirrorType.CUSTOM: return 'Alchemy';
      default: return type;
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#0c0a09] p-4 md:p-8 overflow-y-auto">
      {/* Header */}
      <div className="text-center mb-6 max-w-xl shrink-0">
        <h1 className="cinzel text-2xl md:text-4xl font-bold tracking-[0.3em] text-amber-200/90 mb-2">
          镜 影 录
        </h1>
        <p className="italic text-stone-500 text-xs md:text-sm tracking-widest uppercase">
          Chronicles of the Ancient Mirrors
        </p>
      </div>

      {/* Main Experience Area */}
      <div className="w-full flex flex-col items-center gap-8 mb-24">
        <MirrorFrame type={mirrorType}>
          <CameraPreview 
            mirrorType={mirrorType} 
            onCapture={handleCapture}
            isCapturing={isCapturing}
            customFilterOverride={customFilter}
          />
        </MirrorFrame>

        {/* Oracle Message Display */}
        <div className="min-h-[140px] w-full max-w-2xl flex flex-col items-center text-center px-4">
          {isOracleLoading ? (
            <div className="flex flex-col items-center gap-4 animate-pulse">
              <div className="w-8 h-8 rounded-full border-4 border-t-amber-400 border-amber-400/20 animate-spin" />
              <p className="cinzel text-amber-200/60 text-sm tracking-widest">Waking the Mirror Spirits...</p>
            </div>
          ) : oracleResult ? (
            <div className="space-y-3 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              <div className="cinzel text-xl md:text-2xl text-amber-400">
                {oracleResult.character} <span className="text-stone-500 text-xs ml-2 tracking-widest uppercase">[{oracleResult.era}]</span>
              </div>
              <p className="text-base md:text-lg text-stone-300 italic max-w-lg leading-relaxed">
                "{oracleResult.prophecy}"
              </p>
              <button 
                onClick={() => setOracleResult(null)}
                className="text-[10px] cinzel text-stone-500 hover:text-amber-200 transition-colors uppercase tracking-[0.2em]"
              >
                Clear Vision
              </button>
            </div>
          ) : (
            <div className="text-stone-600 cinzel text-xs space-y-2 max-w-md">
              <p className="tracking-wide uppercase font-bold text-stone-500">{config.name}</p>
              <p className="leading-relaxed opacity-80">{config.description}</p>
            </div>
          )}
        </div>
      </div>

      {/* Controls Container */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-50 w-full px-4">
        
        {/* Alchemy Input (Visible only in CUSTOM mode) */}
        {mirrorType === MirrorType.CUSTOM && (
          <div className="w-full max-w-md animate-in slide-in-from-bottom-2 duration-500 mb-2">
            <div className="flex flex-col gap-1.5 p-3 rounded-2xl bg-black/80 border border-purple-500/30 backdrop-blur-xl shadow-2xl">
              <label className="cinzel text-[10px] text-purple-400/80 tracking-widest uppercase ml-1">Alchemy Formula (CSS Filters)</label>
              <input 
                type="text" 
                value={customFilter}
                onChange={(e) => setCustomFilter(e.target.value)}
                placeholder="e.g. sepia(1) hue-rotate(45deg) contrast(1.5)"
                className="bg-stone-900 border border-stone-800 rounded-lg px-3 py-2 text-xs text-amber-100/90 focus:outline-none focus:border-purple-500/50 transition-colors cinzel font-sans"
              />
            </div>
          </div>
        )}

        {/* Mirror Type Selector */}
        <div className="flex flex-wrap justify-center items-center gap-2 bg-black/60 backdrop-blur-xl p-1.5 rounded-full border border-stone-800/50 shadow-2xl overflow-x-auto max-w-full no-scrollbar">
          {(Object.keys(MirrorType) as Array<keyof typeof MirrorType>).map((type) => (
            <button
              key={type}
              onClick={() => {
                setMirrorType(MirrorType[type]);
                setOracleResult(null);
              }}
              className={`whitespace-nowrap px-3 md:px-5 py-2 rounded-full cinzel text-[10px] md:text-xs tracking-[0.1em] transition-all duration-300 ${
                mirrorType === type 
                  ? 'bg-amber-500/20 text-amber-200 border border-amber-500/30 shadow-[0_0_15px_rgba(245,158,11,0.2)]' 
                  : 'text-stone-500 hover:text-stone-300 border border-transparent'
              }`}
            >
              {getLabel(MirrorType[type])}
            </button>
          ))}
        </div>

        {/* Action Button */}
        <button
          onClick={triggerOracle}
          disabled={isOracleLoading || isCapturing}
          className={`group relative overflow-hidden px-10 py-3.5 rounded-full border border-amber-400/30 transition-all duration-700 cinzel tracking-[0.3em] uppercase text-xs ${
            isOracleLoading 
              ? 'opacity-50 cursor-not-allowed' 
              : 'text-amber-200/80 hover:text-amber-200 hover:border-amber-400/60 active:scale-95'
          }`}
        >
          <span className="relative z-10">Gaze into the soul</span>
          <div className="absolute inset-0 bg-gradient-to-r from-amber-400/0 via-amber-400/5 to-amber-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        </button>
      </div>

      {/* Ambience Layers */}
      <div className="fixed inset-0 pointer-events-none -z-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(44,40,30,0.1)_0%,rgba(12,10,9,1)_100%)]" />
        <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />
      </div>
    </div>
  );
};

export default App;
