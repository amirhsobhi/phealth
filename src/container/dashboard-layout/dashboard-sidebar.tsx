import {
  Box,
  Button,
  Divider,
  Drawer,
  ListItem,
  Typography,
  useMediaQuery,
} from "@mui/material";
import logoImg from "../../assets/img/logo.png";
import theme from "../../assets/theme";
import { Link, useLocation } from "react-router";
import { sideBarItems } from "../../routes/sidebarItems";

export const NavItem = (props: any) => {
  const { href, icon, title, ...others } = props;
  const loc = useLocation();
  const active = href ? loc.pathname === href : false;

  return (
    <ListItem
      disableGutters
      sx={{
        display: "flex",
        mb: 0.5,
        py: 0,
        px: 2,
      }}
      {...others}
    >
      <Button
        href={href}
        startIcon={icon}
        disableRipple
        sx={{
          backgroundColor: active ? "rgba(255,255,255, 0.08)" : "inherit",
          borderRadius: 1,
          color: active ? "secondary.main" : "secondary.contrastText",
          fontWeight: active ? "fontWeightBold " : "inherit",
          justifyContent: "flex-start",
          px: 3,
          textAlign: "left",
          textTransform: "none",
          width: "100%",
          "& .MuiButton-startIcon": {
            color: active ? "secondary.main" : "secondary.contrastText",
          },
          "&:hover": {
            backgroundColor: "rgba(255,255,255, 0.08)",
          },
        }}
      >
        <Box sx={{ flexGrow: 1 }}>{title}</Box>
      </Button>
    </ListItem>
  );
};

export const DashboardSidebar = (props: { open: any; onClose: any }) => {
  const { open, onClose } = props;
  const lgUp = useMediaQuery(theme.breakpoints.up("lg"));

  const content = (
    <>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
        }}
      >
        <div>
          <Box
            sx={{
              p: 1,
              "&&": {
                marginBottom: -2,
              },
            }}
          >
            <Link to="/">
              <img
                src={logoImg}
                alt="Logo"
                width={50}
                height={50}
                style={{ margin: "5px auto 0 auto", display: "block" }}
              />
            </Link>
            <Typography
              sx={{
                "&&": {
                  textAlign: "center",
                  marginTop: 2,
                },
              }}
            >
              PantoHealth
            </Typography>
          </Box>
        </div>
        <Divider
          sx={{
            borderColor: "#2D3748",
            my: 3,
          }}
        />
        <Box sx={{ flexGrow: 1 }}>
          {sideBarItems.map((item) => (
            <NavItem
              key={item.title}
              icon={item.icon}
              href={item.href}
              title={item.title}
            />
          ))}
        </Box>
        <Divider sx={{ borderColor: "#2D3748" }} />
        <Box
          sx={{
            px: 2,
            py: 3,
            textAlign: "center",
          }}
        >
          <Typography variant="caption">This App is just for Demo</Typography>
        </Box>
      </Box>
    </>
  );

  if (lgUp) {
    return (
      <Drawer
        anchor="left"
        open={open}
        onClose={onClose}
        PaperProps={{
          sx: {
            backgroundColor: "#111827",
            color: "#FFFFFF",
            width: 280,
          },
        }}
        variant="persistent"
      >
        {content}
      </Drawer>
    );
  }

  return (
    <Drawer
      anchor="left"
      onClose={onClose}
      open={open}
      PaperProps={{
        sx: {
          backgroundColor: "#111827",
          color: "#FFFFFF",
          width: 280,
        },
      }}
      sx={{ zIndex: (theme) => theme.zIndex.appBar + 100 }}
      variant="temporary"
    >
      {content}
    </Drawer>
  );
};
