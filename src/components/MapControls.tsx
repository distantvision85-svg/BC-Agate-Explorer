import { useMap } from 'react-leaflet';
import { LocateFixed } from 'lucide-react';

export default function MapControls() {
  const map = useMap();

  const handleFocus = () => {
    map.once("locationfound", (e) => {
      map.setView(e.latlng, 10);
    });
    map.once("locationerror", (err) => {
      console.warn("Geolocation unavailable:", err.message);
    });
    map.locate();
  };

  return (
    <button
      type="button"
      onClick={handleFocus}
      className="absolute top-10 right-4 p-3 bg-black/90 text-white border border-white/20 shadow-2xl z-[1000] hover:bg-black"
      aria-label="Focus on my location"
    >
      <LocateFixed size={24} />
    </button>
  );
}
