// src/features/map/components/MapViewer.tsx
import { useEffect, useRef } from "react";
import Map from "ol/Map";
import View from "ol/View";
import TileLayer from "ol/layer/Tile";
import TileWMS from "ol/source/TileWMS";
import OSM from "ol/source/OSM";
import "ol/ol.css";
import { getWmsLayerParams } from "../../../api/geoserver";
import { fromLonLat } from "ol/proj";
interface MapViewerProps {
  layers: string[];
}

export default function MapViewer({ layers }: MapViewerProps) {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    // Capa base OpenStreetMap
    const baseLayer = new TileLayer({
      source: new OSM(),
    });

    // Capas WMS
    const wmsLayers = layers.map(layerName => 
      new TileLayer({
        source: new TileWMS(getWmsLayerParams(layerName)),
      })
    );

    const map = new Map({
      target: mapRef.current!,
      layers: [baseLayer, ...wmsLayers],
      view: new View({
        center: fromLonLat([ -72, 11 ]), // centro inicial aproximado
        zoom: 6, // zoom inicial
        projection: "EPSG:4326",
      }),
    });

    // Ajustar automáticamente la vista al extent combinado de todas las capas WMS
    // Solo si hay al menos una capa WMS
    if (wmsLayers.length > 0) {
      Promise.all(
        wmsLayers.map(layer => {
          return new Promise<number[]>(resolve => {
            const source = layer.getSource() as TileWMS;
            // Esperamos que se carguen los tiles para obtener el extent
            source.on("tileloadend", () => resolve(source.getTileGrid()?.getExtent() ?? [-180,-90,180,90]));
          });
        })
      ).then(extents => {
        // Combinar todos los extent en uno solo
        const combined = extents.reduce(
          (acc, e) => [
            Math.min(acc[0], e[0]),
            Math.min(acc[1], e[1]),
            Math.max(acc[2], e[2]),
            Math.max(acc[3], e[3]),
          ],
          extents[0]
        );
        map.getView().fit(combined, { size: map.getSize(), padding: [50,50,50,50] });
      });
    }

    return () => map.setTarget(undefined);
  }, [layers]);

  return <div ref={mapRef} className="w-full h-full rounded-xl shadow-lg" />;
}
