import { useState } from "react";
import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Outlet } from "react-router";
import { DashboardNavbar } from "./dashboard-navbar";
import { DashboardSidebar } from "./dashboard-sidebar";

interface IDashboardLayoutRoot {
  open: boolean;
}
const DashboardLayoutRoot = styled("div")<IDashboardLayoutRoot>(
  ({ theme, open }) => ({
    display: "flex",
    flex: "1 1 auto",
    maxWidth: "100%",
    height: '100%',
    paddingTop: 64,
    [theme.breakpoints.up("lg")]: {
      paddingLeft: open ? 280 : 0,
    },
  })
);

export const DashboardLayout = (props: any) => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <>
      <DashboardLayoutRoot open={isSidebarOpen}>
        <Box
          sx={{
            display: "flex",
            flex: "1 1 auto",
            flexDirection: "column",
            width: "100%",
            height: "100%",
          }}
        >
          <div style={{ padding: 10, height: "100%" }}>
            {props?.children ? props?.children : <Outlet />}
          </div>
        </Box>
      </DashboardLayoutRoot>
      <DashboardNavbar
        open={isSidebarOpen}
        onSidebarOpen={() => setSidebarOpen(!isSidebarOpen)}
      />
      <DashboardSidebar
        onClose={() => setSidebarOpen(false)}
        open={isSidebarOpen}
      />
    </>
  );
};
