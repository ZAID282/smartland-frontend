declare module 'leaflet' {
  export = L;
  
  namespace L {
    interface MapOptions {
      center?: LatLngExpression;
      zoom?: number;
      layers?: Layer[];
      minZoom?: number;
      maxZoom?: number;
      [key: string]: any;
    }

    interface TileLayerOptions {
      attribution?: string;
      [key: string]: any;
    }

    interface MarkerOptions {
      [key: string]: any;
    }

    type LatLngExpression = LatLng | LatLngLiteral | LatLngTuple;
    type LatLngTuple = [number, number];
    
    interface LatLngLiteral {
      lat: number;
      lng: number;
    }

    class LatLng {
      constructor(latitude: number, longitude: number, altitude?: number);
      lat: number;
      lng: number;
    }

    class Layer {
      addTo(map: Map): this;
      remove(): this;
    }

    class Map {
      setView(center: LatLngExpression, zoom?: number): this;
      remove(): this;
    }

    class Marker extends Layer {
      bindPopup(content: string | HTMLElement): this;
      openPopup(): this;
    }

    class TileLayer extends Layer {}

    function map(element: string | HTMLElement, options?: MapOptions): Map;
    function tileLayer(urlTemplate: string, options?: TileLayerOptions): TileLayer;
    function marker(latlng: LatLngExpression, options?: MarkerOptions): Marker;
  }
}
