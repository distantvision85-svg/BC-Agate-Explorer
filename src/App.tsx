/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import LayerPanel from './components/LayerPanel';
import Legend from './components/Legend';
import MapControls from './components/MapControls';

export default function App() {
  const [layers, setLayers] = useState([
    { id: 'agates', name: 'Agate Locations', enabled: true },
    { id: 'minerals', name: 'Mineral Data', enabled: true },
    { id: 'claims', name: 'Mining Claims', enabled: true },
  ]);

  const toggleLayer = (id: string) => {
    setLayers(layers.map(l => l.id === id ? { ...l, enabled: !l.enabled } : l));
  };

  return (
    <div className="relative w-full h-screen">
      <LayerPanel layers={layers} toggleLayer={toggleLayer} />
      <Legend />
      <MapContainer 
        center={[53.7267, -127.6476]} 
        zoom={6} 
        style={{ width: '100%', height: '100vh', zIndex: 0 }}
      >
        <MapControls />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
      </MapContainer>
    </div>
  );
}



