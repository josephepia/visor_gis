// src/features/map/index.tsx
import ListItems from "./components/ListItems";
import MapViewer from "./components/MapViewer";

export default function MapFeature() {
  return (
    <div className="relative w-full h-screen">
      <div className="p-4">
        <h1 className="text-xl font-bold mb-4">🌍 GeoServer Map Viewer</h1>
      </div>
      <div id="map" className="w-full h-full">
        <MapViewer
        layers={[
          "DACORPOGJA:Hidrografia_Guajira",
          "DACORPOGJA:DA_CORPOGUAJIRA_2025 — AREAS_PROTEGIDAS",
          "DACORPOGJA:Via_Ferrea",
          "DACORPOGJA:Vias",
        ]}
      />
      </div>
      <ListItems className="absolute top-4 left-4 max-w-1/4" />
      
      <button className="absolute top-30 left-4 btn btn-primary">Zoom +</button>
      
      <button className="absolute bottom-4 right-4 btn btn-secondary">
        Capa
      </button>
    </div>
  );
}
