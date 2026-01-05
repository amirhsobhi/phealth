import {
  Drawer,
  Box,
  Typography,
  Autocomplete,
  TextField,
} from "@mui/material";
import MapDataGrid from "./MapDataGrid";
import { useAppDispatch, useAppSelector } from "store/utils";
import {
  selectStations,
  selectUniqueCityNames,
  setSelectedCities,
} from "store/slices";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function CitiesDrawer({ open, onClose }: Props) {
  const dispatch = useAppDispatch();
  const uniqueCities = useAppSelector(selectUniqueCityNames);
  const { selectedCityNames } = useAppSelector(selectStations);

  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
      PaperProps={{
        sx: {
          height: "50vh",
          borderTopLeftRadius: 16,
          borderTopRightRadius: 16,
          p: 2,
        },
      }}
    >
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <Typography variant="h6" sx={{ mb: 1 }}>
          Stations
        </Typography>

        <Autocomplete
          multiple
          options={uniqueCities}
          value={selectedCityNames}
          onChange={(_, newValue) => dispatch(setSelectedCities(newValue))}
          renderInput={(params) => (
            <TextField {...params} label="Filter by City" />
          )}
          sx={{ mb: 2, width: 300 }}
        />

        <Box sx={{ flex: 1 }}>
          <MapDataGrid />
        </Box>
      </Box>
    </Drawer>
  );
}
