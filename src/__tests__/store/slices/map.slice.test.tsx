import {
  mapSlice,
  setSelectedCities,
  fetchGermanyStations,
  selectStations,
  selectUniqueCityNames,
  selectFilteredCities,
} from "store/slices/map.slice";
import type { MapSliceState } from "store/slices/map.slice";
import type { RootState } from "store/store";
import { MapServices } from "store/services/map.services";
import type { AnyAction } from "@reduxjs/toolkit";

jest.mock("@/store/services/map.services");

const reducer = mapSlice.reducer;

describe("Redux Slice: Map", () => {
  const initialState: MapSliceState = {
    isLoading: false,
    state: "idle",
    stations: { list: [], selectedCityNames: [] },
  };

  it("should return the initial state", () => {
    expect(reducer(undefined, {} as AnyAction)).toEqual(initialState);
  });

  describe("Actions", () => {
    it("Given Action: setSelectedCities, Then it should fill the selected city names", () => {
      const cities = ["Berlin", "Hamburg"];
      expect(reducer(initialState, setSelectedCities(cities))).toEqual({
        ...initialState,
        stations: {
          ...initialState.stations,
          selectedCityNames: cities,
        },
      });
    });
  });

  describe("Async Thunks: fetchGermanyStations", () => {
    it("should handle fulfilled state", async () => {
      const mockData = [
        { id: 1, name: "Station 1", city: "Berlin", lat: 52.52, lng: 13.405 },
      ];
      (MapServices.GetBerlinStations as jest.Mock).mockResolvedValue({
        data: mockData,
      });

      // Test pending action
      const pendingAction = { type: fetchGermanyStations.pending.type };
      let state = reducer(initialState, pendingAction);
      expect(state.isLoading).toBe(true);
      expect(state.state).toBe("loading");

      // Test fulfilled action
      const fulfilledAction = {
        type: fetchGermanyStations.fulfilled.type,
        payload: mockData,
      };
      state = reducer(state, fulfilledAction);
      expect(state.isLoading).toBe(false);
      expect(state.state).toBe("idle");
      expect(state.stations.list).toEqual(mockData);
    });

    it("should handle rejected state", () => {
      const rejectedAction = {
        type: fetchGermanyStations.rejected.type,
        error: { message: "fail" },
      };
      const state = reducer(initialState, rejectedAction);
      expect(state.isLoading).toBe(false);
      expect(state.state).toBe("failed");
    });
  });

  describe("Selectors", () => {
    const populatedState: RootState = {
      map: {
        isLoading: false,
        state: "idle",
        stations: {
          list: [
            { id: 1, name: "S1", city: "Berlin", lat: 52.52, lng: 13.405 },
            { id: 2, name: "S2", city: "Hamburg", lat: 53.55, lng: 10.0 },
          ],
          selectedCityNames: ["Berlin"],
        },
      },
    } as unknown as RootState;

    it("selectStations should return stations slice", () => {
      // selectStations from mapSlice.selectors expects RootState, not the slice state
      expect(selectStations(populatedState)).toEqual(
        populatedState.map.stations
      );
    });

    it("selectUniqueCityNames should return unique city names", () => {
      expect(selectUniqueCityNames(populatedState)).toEqual([
        "Berlin",
        "Hamburg",
      ]);
    });

    it("selectFilteredCities should filter stations by selectedCityNames", () => {
      expect(selectFilteredCities(populatedState)).toEqual([
        { id: 1, name: "S1", city: "Berlin", lat: 52.52, lng: 13.405 },
      ]);
    });

    it("selectFilteredCities should return all if no selection", () => {
      const stateNoSelection = {
        ...populatedState,
        map: {
          ...populatedState.map,
          stations: { ...populatedState.map.stations, selectedCityNames: [] },
        },
      };
      expect(selectFilteredCities(stateNoSelection)).toEqual(
        populatedState.map.stations.list
      );
    });
  });
});
