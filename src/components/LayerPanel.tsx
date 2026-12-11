import { useState } from 'react';
import { PanelLeftClose, PanelLeftOpen } from 'lucide-react';

interface Layer {
  id: string;
  name: string;
  enabled: boolean;
}

export default function LayerPanel({ layers, toggleLayer }: { 
  layers: Layer[]; 
  toggleLayer: (id: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={`absolute top-0 left-0 h-full bg-[#141414] shadow-2xl z-10 transition-transform duration-300 border-r border-white/10 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`} style={{ width: '320px' }}>
      <div className="p-8 flex justify-between items-center bg-[#141414]">
        <h2 className="text-xl font-black uppercase tracking-tighter text-[#F97316]">Layers</h2>
        <button className="text-white/50 hover:text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <PanelLeftClose /> : <PanelLeftOpen />}
        </button>
      </div>
      <div className="p-8">
        {layers.map(layer => (
          <div key={layer.id} className="flex items-center mb-6 text-sm font-bold uppercase tracking-widest text-white/80 hover:text-[#F97316] cursor-pointer" onClick={() => toggleLayer(layer.id)}>
            <div className={`w-4 h-4 mr-4 border ${layer.enabled ? 'bg-[#F97316] border-[#F97316]' : 'bg-transparent border-white/40'}`}></div>
            <label>{layer.name}</label>
          </div>
        ))}
      </div>
    </div>
  );
}
