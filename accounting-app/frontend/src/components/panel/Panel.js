import React from "react";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";

import { Title } from "../ui/Title";

export const Panel = () => {
  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Title>Panel principal</Title>
        <Box></Box>
      </Box>
      <Divider sx={{ marginBottom: 1 }} />
    </>
  );
};
