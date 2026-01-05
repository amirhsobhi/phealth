import type { PropsWithChildren } from "react";
import { MapContainer, TileLayer, type MapContainerProps } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import HomeControl from "./controls/reset_to_home";

import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

const initialCenter: [number, number] = [51.505, -0.09]; //london;
const initialZoom: number = 13;

type MapViewerProps = MapContainerProps;

const MapViewer: React.FC<PropsWithChildren<MapViewerProps>> = (props) => {
  const { center, zoom, children, ...restProps } = props;
  const currentZoom = zoom || initialZoom;
  const currentCenter = center || initialCenter;
  return (
    <div style={{ height: "calc(100vh - 85px)", width: "100%" }}>
      <MapContainer
        center={currentCenter}
        zoom={currentZoom}
        style={{ height: "100%", width: "100%" }}
        {...restProps}
      >
        <HomeControl
          INITIAL_CENTER={currentCenter as any}
          INITIAL_ZOOM={currentZoom}
        />
        <TileLayer
          attribution='&copy; <a href="https://osm.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {children}
      </MapContainer>
    </div>
  );
};

export default MapViewer;
