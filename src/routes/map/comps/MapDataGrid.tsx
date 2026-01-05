import {
  DataGrid,
  type GridColDef,
  type GridRowParams,
} from "@mui/x-data-grid";
import { useMap } from "react-leaflet";
import { selectFilteredCities } from "store/slices/index";
import { useAppSelector } from "store/utils";

const columns: GridColDef[] = [
  { field: "name", headerName: "Name", flex: 1, filterable: false },
  { field: "city", headerName: "City", flex: 1 },
  { field: "lat", headerName: "Latitude", flex: 1, filterable: false },
  { field: "lng", headerName: "Longitude", flex: 1, filterable: false },
];

export default function MapDataGrid() {
  const map = useMap();
  const filteredCities = useAppSelector(selectFilteredCities);

  const handleRowClick = (params: GridRowParams) => {
    const { lat, lng } = params.row;
    map.flyTo([lat, lng], 14, { duration: 1.2 });
  };

  return (
    <DataGrid
      rows={filteredCities || []}
      columns={columns}
      pageSizeOptions={[10, 30]}
      disableColumnMenu={true}
      initialState={{
        pagination: { paginationModel: { pageSize: 10, page: 0 } },
      }}
      disableRowSelectionOnClick
      onRowClick={handleRowClick}
    />
  );
}
