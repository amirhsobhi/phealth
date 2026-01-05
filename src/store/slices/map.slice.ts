import { MapServices } from "store/services/map.services";
import { createAppSlice } from "../utils";
import type { RootState } from "store/store";
import type { PayloadAction } from "@reduxjs/toolkit";

type MapStationItemStruct = {
  id: number;
  name: string;
  city: string;
  lat: number;
  lng: number;
};

type MapStationsStruct = {
  list: MapStationItemStruct[];
  selectedCityNames: string[];
};

export type MapSliceState = {
  isLoading?: boolean;
  state: "idle" | "loading" | "failed";
  stations: MapStationsStruct;
};

const initialState: MapSliceState = {
  isLoading: false,
  state: "idle",
  stations: { list: [], selectedCityNames: [] },
};

export const mapSlice = createAppSlice({
  name: "map",
  initialState,
  reducers: (create) => ({
    setSelectedCities: create.reducer((state, action: PayloadAction<string[]>) => {
      state.stations.selectedCityNames = action.payload;
    }),
    fetchGermanyStations: create.asyncThunk(
      async () => {
        const response = await MapServices.GetBerlinStations();
        return response.data;
      },
      {
        pending: (state) => {
          state.isLoading = true;
          state.state = "loading";
        },
        fulfilled: (state, action) => {
          state.isLoading = false;
          state.state = "idle";
          state.stations.list = action.payload;
        },
        rejected: (state) => {
          state.isLoading = false;
          state.state = "failed";
        },
      }
    ),
  }),
  // You can define your selectors here. These selectors receive the slice
  // state as their first argument.
  selectors: {
    selectStations: (state) => state.stations,
  },
});

export const { fetchGermanyStations, setSelectedCities } = mapSlice.actions;

export const { selectStations } = mapSlice.selectors;

export const selectUniqueCityNames = (state: RootState) =>
  Array.from(new Set(state.map.stations.list.map((city) => city.city)));

export const selectFilteredCities = (state: RootState) => {
  const { list, selectedCityNames } = state.map.stations;
  if (selectedCityNames.length === 0) return list;
  return list.filter(city => selectedCityNames.includes(city.city));
};