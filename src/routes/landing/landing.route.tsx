import React from "react";
import { Box, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import Logo from "assets/img/logo.png";

const LandingRoute: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundColor: "#f5f5f5",
        px: 2,
      }}
    >
      <Box
        component="img"
        src={Logo}
        alt="Brand Logo"
        sx={{
          width: 120,
          height: 120,
          mb: 3,
        }}
      />

      <Typography variant="h3" sx={{ mb: 2, fontWeight: "bold" }}>
        Welcome to the Demo Application
      </Typography>

      <Typography variant="h6" sx={{ mb: 4, color: "text.secondary" }}>
        We will show you the map data
      </Typography>

      <Button
        variant="contained"
        size="large"
        onClick={() => navigate("/map")}
        sx={{ px: 4, py: 1.5 }}
      >
        Go to Map
      </Button>
    </Box>
  );
};

export default LandingRoute;
