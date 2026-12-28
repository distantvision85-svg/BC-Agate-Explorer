import { useState } from 'react';
import { Minimize2, Maximize2 } from 'lucide-react';

export default function Legend() {
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <button 
        onClick={() => setMinimized(false)}
        className="absolute bottom-10 right-10 bg-black/90 p-4 border border-white/20 shadow-2xl z-[1000] text-white"
        aria-label="Expand legend"
      >
        <Maximize2 size={24} />
      </button>
    );
  }

  return (
    <div className="absolute bottom-10 right-10 w-[240px] bg-black/90 p-6 border border-white/20 shadow-2xl z-[1000]">
      <div className="flex justify-between items-center mb-4 border-b border-white/20 pb-2">
        <h3 className="text-xs font-black uppercase tracking-widest text-white">Legend</h3>
        <button onClick={() => setMinimized(true)} className="text-white">
          <Minimize2 size={16} />
        </button>
      </div>
      <ul className="space-y-4">
        <li className="flex gap-3 items-center">
          <div className="w-4 h-4 bg-[#F97316] shrink-0"></div>
          <span className="text-[11px] font-black uppercase leading-none">Agate Clusters</span>
        </li>
        <li className="flex gap-3 items-center">
          <div className="w-4 h-4 border-2 border-[#3B82F6] shrink-0"></div>
          <span className="text-[11px] font-black uppercase leading-none">Mineral Data</span>
        </li>
        <li className="flex gap-3 items-center">
          <div className="w-4 h-4 bg-[#22C55E] shrink-0"></div>
          <span className="text-[11px] font-black uppercase leading-none">Mining Claims</span>
        </li>
      </ul>
    </div>
  );
}
