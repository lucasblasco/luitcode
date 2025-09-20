import React from "react";
import PropTypes from "prop-types";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FileUpload from "@mui/icons-material/FileUpload";
import Typography from "@mui/material/Typography";

export const UploadFile = ({ fileName, handleSelectFile }) => {
  return (
    <Box
      sx={{
        marginTop: 1,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <label htmlFor="btn-upload">
        <input id="btn-upload" name="btn-upload" style={{ display: "none" }} type="file" onChange={handleSelectFile} />
        <Button className="btn-choose" variant="outlined" component="span">
          <FileUpload />
          Buscar
        </Button>
      </label>
      <Typography variant="button" gutterBottom sx={{ ml: 2 }}>
        {fileName}
      </Typography>
    </Box>
  );
};

UploadFile.propTypes = {
  fileName: PropTypes.string,
  handleSelectFile: PropTypes.func,
};
