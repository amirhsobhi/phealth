import { useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";

const HomeControl: React.FC<{
  INITIAL_CENTER: [number, number];
  INITIAL_ZOOM: number;
}> = (props) => {
  const map = useMap();

  useEffect(() => {
    const Home = L.Control.extend({
      options: {
        position: "topleft",
      },

      onAdd() {
        const btn = L.DomUtil.create(
          "button",
          "leaflet-bar leaflet-control leaflet-control-custom"
        );

        btn.innerHTML = "🏠";
        btn.title = "Reset map";
        btn.style.width = "34px";
        btn.style.height = "34px";
        btn.style.cursor = "pointer";
        btn.style.backgroundColor = "white";
        btn.style.fontSize = "18px";

        btn.onclick = () => {
          map.setView(props.INITIAL_CENTER, props.INITIAL_ZOOM);
        };

        // prevent map click/drag
        L.DomEvent.disableClickPropagation(btn);

        return btn;
      },
    });

    const homeControl = new Home();
    map.addControl(homeControl);

    return () => {
      map.removeControl(homeControl);
    };
  }, [map]);

  return null;
};
export default HomeControl;
