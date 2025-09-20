import React from "react";
import Box from "@mui/material/Box";
import { DashboardRoutes } from "../routers/DashboardRoutes";
import { MainContent } from "./ui/MainContent";
import { Sidebar } from "./ui/Sidebar";

export const Dashboard = () => {
  return (
    <Box sx={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar />
      <MainContent>
        <DashboardRoutes />
      </MainContent>
    </Box>
  );
};
