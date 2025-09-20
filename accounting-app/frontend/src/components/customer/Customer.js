import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import EditIcon from "@mui/icons-material/Edit";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import { customerClearActive, customerSetActive, customersStartLoading, customerStartDelete } from "../../actions/customer";
import { Title } from "../ui/Title";
import { EmptyData } from "../ui/EmptyData";

export const Customer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { customers } = useSelector((state) => state.customer);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Se eliminará el cliente, ¿Desea continuar?",
      icon: "warning",
      showDenyButton: false,
      showCancelButton: true,
      cancelButtonText: `Cancelar`,
      confirmButtonText: "Eliminar",
      confirmButtonColor: "#237A4D",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(customerStartDelete(id));
      }
    });
  };

  const displayData = customers.length > 0;

  const handleOpenForm = (customer) => {
    if (customer) {
      dispatch(customerSetActive(customer));
    } else {
      dispatch(customerClearActive());
    }
    navigate("/customers/detail");
  };

  const handleRefresh = () => {
    dispatch(customersStartLoading());
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Title>Clientes</Title>
        <Box>
          <Button variant="text" startIcon={<RefreshIcon />} sx={{ mr: 2 }} onClick={handleRefresh}>
            Actualizar
          </Button>
          <Button variant="text" startIcon={<PersonAddIcon />} sx={{ mr: 2 }} onClick={() => handleOpenForm(null)}>
            Nuevo cliente
          </Button>
        </Box>
      </Box>
      <Divider sx={{ marginBottom: 1 }} />
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Razón social</TableCell>
            <TableCell>CUIT</TableCell>
            <TableCell>Correo electrónico</TableCell>
            <TableCell>Tel. móvil</TableCell>
            <TableCell>Tel. fijo</TableCell>
            <TableCell>Dirección</TableCell>
            <TableCell>Localidad</TableCell>
            <TableCell>Acciones</TableCell>
          </TableRow>
        </TableHead>
        {displayData && (
          <TableBody>
            {customers.map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.businessName}</TableCell>
                <TableCell>{row.sti}</TableCell>
                <TableCell>{row.email}</TableCell>
                <TableCell>{row.mobilePhone}</TableCell>
                <TableCell>{row.phone}</TableCell>
                <TableCell>{row.address}</TableCell>
                <TableCell>{row.city}</TableCell>
                <TableCell>
                  <IconButton aria-label="edit" color="primary" onClick={() => handleOpenForm(row)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton aria-label="delete" onClick={() => handleDelete(row.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        )}
      </Table>

      {!displayData && <EmptyData />}
    </>
  );
};
