import styled from "@emotion/styled";
import { AppBar, IconButton, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

const DashboardNavbarRoot = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  boxShadow: theme.shadows[3],
}));

export const DashboardNavbar = (props: any) => {
  const { open, onSidebarOpen, ...other } = props;

  return (
    <DashboardNavbarRoot
      sx={{
        left: {
          lg: open ? 280 : 0,
        },
        width: {
          lg: open ? "calc(100% - 280px)" : "100%",
        },
      }}
      {...other}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: 64,
          left: 0,
          px: 2,
        }}
      >
        <IconButton onClick={onSidebarOpen}>
          <MenuIcon fontSize="small" />
        </IconButton>
        <Typography
          ml={2}
          color="black"
          visibility={open ? "hidden" : "visible"}
        >
          PantoHealth
        </Typography>
      </Toolbar>
    </DashboardNavbarRoot>
  );
};
