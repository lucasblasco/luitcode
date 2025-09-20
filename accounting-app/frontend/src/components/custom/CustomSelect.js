import React from "react";
import PropTypes from "prop-types";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";

export const CustomSelect = ({ label, name, onChange, selectedValue, values }) => {
  return (
    <FormControl variant="standard" sx={{ minWidth: 150 }}>
      <InputLabel id="demo-select-small">{label}</InputLabel>
      <Select
        variant="standard"
        labelId="demo-select-small"
        id="demo-select-small"
        value={selectedValue}
        label={label}
        onChange={onChange}
        name={name}
        fullWidth
      >
        <MenuItem value="">
          <em>Ninguno</em>
        </MenuItem>
        {values &&
          values.map((value) => (
            <MenuItem key={value.id} value={value.id}>
              {value.name}
            </MenuItem>
          ))}
      </Select>
    </FormControl>
  );
};

CustomSelect.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  values: PropTypes.array.isRequired,
};
