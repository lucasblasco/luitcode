import React from "react";
import { useDispatch, useSelector } from "react-redux";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import SupervisedUserCircleIcon from "@mui/icons-material/SupervisedUserCircle";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { useForm } from "../../hooks/useForm";
import { useNavigate } from "react-router-dom";
import { customerClearActive, customerStartUpdate, customerStartCreate } from "../../actions/customer";

const initialState = {
  businessName: "",
  email: "",
  mobilePhone: "",
  phone: "",
  address: "",
  city: "",
  sti: "",
};

export const CustomerForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { activeCustomer } = useSelector((state) => state.customer);
  const edit = activeCustomer ? true : false;

  const initForm = edit ? { ...activeCustomer } : initialState;

  const [formValues, handleInputChange] = useForm(initForm);
  const { businessName, email, mobilePhone, phone, address, city, sti } = formValues;

  const handleSummit = (event) => {
    event.preventDefault();

    if (edit) {
      dispatch(customerStartUpdate(formValues));
    } else {
      dispatch(customerStartCreate(formValues));
    }
    navigate("/customers");
  };

  const handleBack = () => {
    dispatch(customerClearActive());
    navigate("/customers");
  };

  return (
    <Container component="main">
      <Box
        sx={{
          marginTop: 8,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
          <SupervisedUserCircleIcon />
        </Avatar>
        <Typography component="h1" variant="h5">
          {edit ? "Editar" : "Nuevo"} cliente
        </Typography>
        <Box component="form" onSubmit={handleSummit} noValidate sx={{ mt: 1 }}>
          <Grid container spacing={1}>
            <Grid item xs={12} sm={12}>
              <TextField
                margin="normal"
                required
                fullWidth
                label="Razón social"
                name="businessName"
                autoComplete="off"
                value={businessName}
                onChange={handleInputChange}
                autoFocus
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField margin="normal" required fullWidth name="sti" label="CUIT" value={sti} onChange={handleInputChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                margin="normal"
                required
                fullWidth
                name="email"
                label="Correo electrónico"
                value={email}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                margin="normal"
                fullWidth
                name="mobilePhone"
                label="Teléfono móvil"
                value={mobilePhone}
                onChange={handleInputChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField margin="normal" fullWidth name="phone" label="Teléfono fijo" value={phone} onChange={handleInputChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField margin="normal" fullWidth name="address" label="Dirección" value={address} onChange={handleInputChange} />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField margin="normal" fullWidth name="city" label="Localidad" value={city} onChange={handleInputChange} />
            </Grid>
            <Grid item xs={4} sm={3}>
              <Button type="button" fullWidth variant="outlined" sx={{ mt: 3, mb: 2 }} onClick={handleBack}>
                Volver
              </Button>
            </Grid>
            <Grid item xs={8} sm={9}>
              <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
                Guardar
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};
