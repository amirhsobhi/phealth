import { useEffect, useState } from "react";
import MapViewer from "components/MapViewer";

import {
  fetchGermanyStations,
  selectFilteredCities,
  selectStations,
} from "store/slices";
import { useAppDispatch, useAppSelector } from "store/utils";
import { Marker, Popup } from "react-leaflet";
import CitiesDrawer from "./comps/CitiesDrawer";
import { Box, Button } from "@mui/material";

const MapRoute: React.FC = () => {
  const [open, setOpen] = useState(false);

  const dispatch = useAppDispatch();
  const { selectedCityNames } = useAppSelector(selectStations);
  const filteredCities = useAppSelector(selectFilteredCities);

  useEffect(() => {
    dispatch(fetchGermanyStations());
  }, []);

  return (
    <Box position="relative">
      <MapViewer center={[51.1657, 10.4515]} zoom={7}>
        <Button
          sx={{ position: "absolute", top: 5, zIndex: 1234, right: 5 }}
          variant="contained"
          onClick={() => setOpen(!open)}
        >
          Data Grid{" "}
          {selectedCityNames.length > 0 &&
            `Filtered (${selectedCityNames.length})`}
        </Button>
        <CitiesDrawer open={open} onClose={() => setOpen(false)} />
        {filteredCities.map((station) => {
          return (
            <Marker position={[station.lat, station.lng]} key={station.id}>
              <Popup>
                <strong>{station.name}</strong>
                <br />
                {station.city}
              </Popup>
            </Marker>
          );
        })}
      </MapViewer>
    </Box>
  );
};

export default MapRoute;
