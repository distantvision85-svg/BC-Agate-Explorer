/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useState } from 'react';
import { CircleMarker, LayerGroup, MapContainer, Popup, TileLayer } from 'react-leaflet';
import LayerPanel from './components/LayerPanel';
import Legend from './components/Legend';
import MapControls from './components/MapControls';

interface SiteFeature {
  id: string;
  layerId: 'agates' | 'minerals' | 'claims';
  name: string;
  region: string;
  lat: number;
  lng: number;
  notes: string;
}

const BC_SITES: SiteFeature[] = [
  // Agate Clusters (#F97316)
  { id: 'ag-1', layerId: 'agates', name: 'Fraser River Gravel Bars', region: 'Hope / Chilliwack', lat: 49.381, lng: -121.442, notes: 'Banded chalcedony, jasper, and nephrite cobbles along low-water river bars.' },
  { id: 'ag-2', layerId: 'agates', name: 'Monte Lake Basalt Beds', region: 'Thompson-Nicola', lat: 50.517, lng: -119.839, notes: 'Fortification agate nodules and zeolite vugs in Tertiary volcanic flows.' },
  { id: 'ag-3', layerId: 'agates', name: 'Walker Creek Agate Zone', region: 'McBride / Robson Valley', lat: 53.854, lng: -120.752, notes: 'Blue-grey banded agate and quartz geodes in weathered float.' },
  { id: 'ag-4', layerId: 'agates', name: 'Agate Beach (Naikoon)', region: 'Haida Gwaii', lat: 54.027, lng: -132.028, notes: 'Wave-polished translucent beach agates along Graham Island north shore.' },
  { id: 'ag-5', layerId: 'agates', name: 'Vernon / Okanagan Highlands', region: 'North Okanagan', lat: 50.267, lng: -119.272, notes: 'Thunder eggs, opalized wood, and moss agate in basaltic talus.' },
  { id: 'ag-6', layerId: 'agates', name: 'Princeton / Similkameen', region: 'Similkameen', lat: 49.459, lng: -120.506, notes: 'Petrified wood, amber-bearing coal seams, and red jasper.' },

  // Mineral Data (#3B82F6)
  { id: 'mn-1', layerId: 'minerals', name: 'Highland Valley Copper Belt', region: 'Logan Lake', lat: 50.483, lng: -121.050, notes: 'Porphyry Cu-Mo mineralization with bornite, chalcopyrite, and malachite.' },
  { id: 'mn-2', layerId: 'minerals', name: 'Lillooet Nephrite Jade Zone', region: 'Bridge River', lat: 50.686, lng: -121.938, notes: 'Serpentinite belt hosting alluvial nephrite jade boulders and talc.' },
  { id: 'mn-3', layerId: 'minerals', name: 'Mount Meager Volcanic Complex', region: 'Pemberton', lat: 50.630, lng: -123.505, notes: 'Obsidian, pumice, and hydrothermal silica alteration zones.' },
  { id: 'mn-4', layerId: 'minerals', name: 'Cassiar Jade & Serpentinite', region: 'Northern BC', lat: 59.283, lng: -129.833, notes: 'High-grade nephrite jade lenses and ultramafic mineral occurrences.' },
  { id: 'mn-5', layerId: 'minerals', name: 'Slocan Silver-Lead-Zinc', region: 'West Kootenay', lat: 49.984, lng: -117.274, notes: 'Historic vein deposits with galena, sphalerite, and quartz crystals.' },
  { id: 'mn-6', layerId: 'minerals', name: 'Prince George / Nechako Basin', region: 'Central Interior', lat: 53.917, lng: -122.749, notes: 'Glaciofluvial gravels with jasper, quartz, and volcanic clasts.' },

  // Mining Claims (#22C55E)
  { id: 'cl-1', layerId: 'claims', name: 'Barkerville / Williams Creek', region: 'Cariboo Placer District', lat: 53.068, lng: -121.515, notes: 'Historic Cariboo placer gold belt; verify MTO status before prospecting.' },
  { id: 'cl-2', layerId: 'claims', name: 'Likely / Quesnel River', region: 'Cariboo', lat: 52.615, lng: -121.564, notes: 'Active placer benches and recreational panning reserve sections.' },
  { id: 'cl-3', layerId: 'claims', name: 'Manson Creek / Omineca', region: 'Omineca', lat: 55.668, lng: -124.477, notes: 'Classic placer gold creek system north of Fort St. James.' },
  { id: 'cl-4', layerId: 'claims', name: 'Dease Lake / Thibert Creek', region: 'Stikine', lat: 58.438, lng: -130.002, notes: 'Northern placer gold belt; check Mineral Titles Online for open ground.' },
  { id: 'cl-5', layerId: 'claims', name: 'Atlin Placer District', region: 'Northwest BC', lat: 59.578, lng: -133.694, notes: 'Pine Creek and Spruce Creek placer gold drainages.' },
  { id: 'cl-6', layerId: 'claims', name: 'Tulameen Platinum-Gold', region: 'Similkameen', lat: 49.545, lng: -120.761, notes: 'Alluvial gold and platinum group placers along Tulameen River.' },
];

const LAYER_STYLES = {
  agates: { color: '#F97316', fillColor: '#F97316', fillOpacity: 0.75, radius: 8 },
  minerals: { color: '#3B82F6', fillColor: '#1D4ED8', fillOpacity: 0.45, radius: 8 },
  claims: { color: '#22C55E', fillColor: '#22C55E', fillOpacity: 0.7, radius: 8 },
} as const;

export default function App() {
  const [layers, setLayers] = useState([
    { id: 'agates', name: 'Agate Locations', enabled: true },
    { id: 'minerals', name: 'Mineral Data', enabled: true },
    { id: 'claims', name: 'Mining Claims', enabled: true },
  ]);

  const toggleLayer = (id: string) => {
    setLayers(layers.map(l => l.id === id ? { ...l, enabled: !l.enabled } : l));
  };

  const isEnabled = (id: string) => layers.find(l => l.id === id)?.enabled ?? false;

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
        {(['agates', 'minerals', 'claims'] as const).map(layerId =>
          isEnabled(layerId) ? (
            <LayerGroup key={layerId}>
              {BC_SITES.filter(s => s.layerId === layerId).map(site => (
                <CircleMarker
                  key={site.id}
                  center={[site.lat, site.lng]}
                  pathOptions={LAYER_STYLES[layerId]}
                  radius={LAYER_STYLES[layerId].radius}
                >
                  <Popup>
                    <div className="text-xs">
                      <div className="font-bold">{site.name}</div>
                      <div className="text-gray-600">{site.region}</div>
                      <p className="mt-1">{site.notes}</p>
                    </div>
                  </Popup>
                </CircleMarker>
              ))}
            </LayerGroup>
          ) : null
        )}
      </MapContainer>
    </div>
  );
}
