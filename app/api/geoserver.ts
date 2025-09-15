// src/api/geoserver.ts
import axios from "axios";

const geoserverClient = axios.create({
  baseURL: "https://geoserver.guajiratravel.com/geoserver/DACORPOGJA/wms", // tu endpoint
  params: {
    service: "WMS",
    version: "1.1.1",
    request: "GetMap",
    srs: "EPSG:4326",
    width: 800,
    height: 600,
    format: "image/png",
  },
});
export const GEO_BASE_URL = "https://geoserver.guajiratravel.com/geoserver/DACORPOGJA/wms";

export const getWmsLayerParams = (layer: string) => ({
  url: GEO_BASE_URL,
  params: {
    LAYERS: layer,
    TILED: true,
    FORMAT: "image/png",
    VERSION: "1.1.0",
  },
});

export const getGeoServerLayer = async (layer: string, bbox: string) => {
  const response = await geoserverClient.get("", {
    params: {
      layers: layer,
      bbox,
    },
    responseType: "blob", // porque devuelve imagen
  });

  return URL.createObjectURL(response.data);
};
