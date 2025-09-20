import React from "react";
import PropTypes from "prop-types";
import Typography from "@mui/material/Typography";

export const Title = ({ children }) => {
  return (
    <>
      <Typography component="h2" variant="h6" color="primary" gutterBottom sx={{ paddingLeft: 1 }}>
        {children}
      </Typography>
    </>
  );
};

Title.propTypes = {
  children: PropTypes.node,
};
