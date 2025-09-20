import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Select from "@mui/material/Select";
import Typography from "@mui/material/Typography";
import { customerClearActive, customerSetActive } from "../../actions/customer";

export const SelectCustomerForm = ({ showDetailPanel = true }) => {
  const dispatch = useDispatch();
  const { customers, activeCustomer } = useSelector((state) => state.customer);
  const [select, setSelect] = useState("");

  const handleChange = (event) => {
    const id = event.target.value;
    setSelect(id);
    if (id === "" || !id) {
      dispatch(customerClearActive());
      return;
    }
    const selected = customers.filter((customer) => customer.id === id)[0];
    dispatch(customerSetActive(selected));
  };

  return (
    <Grid sx={{ display: "flex", flexDirection: "column", alignContent: "center" }}>
      <Grid item xs={12} sm={12}>
        <InputLabel id="demo-select-small">Cliente</InputLabel>
        <Select
          variant="standard"
          labelId="demo-select-small"
          id="demo-select-small"
          value={select}
          label="Cliente"
          onChange={handleChange}
          fullWidth
        >
          <MenuItem value="">
            <em>Ninguno</em>
          </MenuItem>
          {customers &&
            customers.map((customer) => (
              <MenuItem key={customer.id} value={customer.id}>
                {customer.businessName}
              </MenuItem>
            ))}
        </Select>
      </Grid>
      {showDetailPanel && (
        <Grid container direction="column">
          <Typography variant="overline" gutterBottom sx={{ mt: 2 }}>
            Datos
          </Typography>
          <Box
            sx={{
              marginTop: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {activeCustomer && (
              <Grid container>
                <Grid item xs={6}>
                  <Typography variant="button" gutterBottom>
                    CUIT
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography gutterBottom>{activeCustomer?.sti}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="button" gutterBottom>
                    Razón social
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography gutterBottom>{activeCustomer?.businessName}</Typography>
                </Grid>
              </Grid>
            )}
            {!activeCustomer && (
              <Grid container>
                <Grid item xs={12}>
                  <Typography variant="button" gutterBottom>
                    Seleccione un cliente, por favor...
                  </Typography>
                </Grid>
              </Grid>
            )}
          </Box>
        </Grid>
      )}
    </Grid>
  );
};

SelectCustomerForm.propTypes = {
  showDetailPanel: PropTypes.bool,
};
