import "@testing-library/jest-dom";
import React from "react";
import { screen, waitFor, fireEvent } from "@testing-library/react";

import createSetup, { type SetupFunction } from "utils/testSetup";
import type { RootState } from "store/store";
import MapRoute from "routes/map/map.route";
import { fetchGermanyStations } from "store/slices";


jest.mock("components/MapViewer", () => {
  return ({ children }: { children: React.ReactNode }) => (
    <div data-testid="map-viewer">{children}</div>
  );
});

jest.mock("routes/map/comps/MapDataGrid", () => {
  return () => <div data-testid="map-data-grid" />;
});

jest.mock("react-leaflet", () => ({
  Marker: ({ children }: any) => (
    <div data-testid="marker">{children}</div>
  ),
  Popup: ({ children }: any) => (
    <div data-testid="popup">{children}</div>
  ),
  useMap: () => ({
    flyTo: jest.fn(),
  }),
}));

jest.mock("store/slices", () => {
  const actual = jest.requireActual("store/slices");
  return {
    ...actual,
    fetchGermanyStations: jest.fn(() => ({
      type: "map/fetchGermanyStations",
    })),
  };
});

describe("MapRoute", () => {
  let setup: SetupFunction;
  let state: Pick<RootState, "map">;

  beforeEach(() => {
    jest.clearAllMocks();

    state = {
      map: {
        state: "idle",
        isLoading: false,
        stations: {
          list: [
            {
              id: 1,
              name: "Berlin Station",
              city: "Berlin",
              lat: 52.52,
              lng: 13.405,
            },
          ],
          selectedCityNames: [],
        },
      },
    };

    setup = createSetup({
      component: MapRoute,
      state,
    });
  });

  it("renders without crashing", async () => {
    const { container } = setup();

    await waitFor(() => {
      expect(container).toBeInTheDocument();
    });
  });

  it("dispatches fetchGermanyStations on mount", async () => {
    setup();

    await waitFor(() => {
      expect(fetchGermanyStations).toHaveBeenCalledTimes(1);
    });
  });

  it("renders the map viewer container", () => {
    setup();
    expect(screen.getByTestId("map-viewer")).toBeInTheDocument();
  });

  it("renders markers for filtered cities", () => {
    setup();

    const markers = screen.getAllByTestId("marker");
    expect(markers).toHaveLength(1);

    expect(screen.getByText("Berlin Station")).toBeInTheDocument();
    expect(screen.getByText("Berlin")).toBeInTheDocument();
  });

  it("toggles the cities drawer button", () => {
    setup();

    const button = screen.getByRole("button", {
      name: /Data Grid/i,
    });

    expect(button).toBeInTheDocument();

    fireEvent.click(button);
    fireEvent.click(button);

    expect(button).toHaveTextContent("Data Grid");
  });

  it("renders MapDataGrid inside CitiesDrawer when opened", () => {
    setup();

    const button = screen.getByRole("button", {
      name: /Data Grid/i,
    });

    fireEvent.click(button);

    expect(screen.getByTestId("map-data-grid")).toBeInTheDocument();
  });
});
