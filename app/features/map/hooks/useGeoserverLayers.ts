// src/features/map/hooks/useGeoServerLayers.ts
import { useQuery } from "@tanstack/react-query";
import { getGeoServerLayer } from "../../../api/geoserver";

export const useGeoServerLayers = (layer: string, bbox: string) => {
  return useQuery({
    queryKey: ["geoserver", layer, bbox],
    queryFn: () => getGeoServerLayer(layer, bbox),
  });
};
