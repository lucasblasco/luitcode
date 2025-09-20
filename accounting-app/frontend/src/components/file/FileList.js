import React, { useState } from "react";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";

import { fileStartLoading, fileStartDelete } from "../../actions/uploadFile";
import { Title } from "../ui/Title";
import { Loading } from "../ui/Loading";
import { EmptyData } from "../ui/EmptyData";
import { CustomSelect } from "../custom/CustomSelect";
import { dateFullFormat } from "../../helpers/format";

const Header = styled(Box)`
  display: flex;
`;

const Separator = styled(Box)`
  flex-grow: 1;
`;

export const FileList = () => {
  const dispatch = useDispatch();
  const { files, loading } = useSelector((state) => state.file);
  const { customers } = useSelector((state) => state.customer);
  const [selectCustomer, setSelectCustomer] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const customersToSelect = customers.map((customer) => ({ id: customer.id, name: customer.businessName })) || null;
  const displayData = !!selectCustomer;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleRefresh = () => {
    dispatch(fileStartLoading({ customerId: selectCustomer }));
  };

  const customerHandleChange = (event) => {
    const id = event.target.value;
    setSelectCustomer(id);
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Se eliminará el archivo subido junto con sus comprobantes, ¿Desea continuar?",
      icon: "warning",
      showDenyButton: false,
      showCancelButton: true,
      cancelButtonText: `Cancelar`,
      confirmButtonText: "Eliminar",
      confirmButtonColor: "#237A4D",
    }).then((result) => {
      if (result.isConfirmed) {
        dispatch(fileStartDelete(id));
      }
    });
  };

  return (
    <>
      <Header>
        <Title>Archivos</Title>
        <Separator />
        <CustomSelect
          sx={{ mr: 3, p: 1 }}
          label="Cliente"
          name="customer"
          selectedValue={selectCustomer}
          onChange={customerHandleChange}
          values={customersToSelect}
        />
        <Button variant="text" startIcon={<RefreshIcon />} sx={{ mr: 2 }} onClick={handleRefresh} disabled={!displayData}>
          Actualizar
        </Button>
      </Header>
      <Divider sx={{ marginBottom: 1 }} />
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Fecha</TableCell>
            <TableCell>Archivo</TableCell>
            <TableCell>Registros</TableCell>
            <TableCell>Tamaño</TableCell>
            <TableCell>Acciones</TableCell>
          </TableRow>
        </TableHead>

        {displayData && (
          <TableBody>
            {files.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
              <TableRow key={row.id}>
                <TableCell>{dateFullFormat(row.registerDate)}</TableCell>
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.count}</TableCell>
                <TableCell>{row.size}</TableCell>
                <TableCell>
                  <IconButton aria-label="delete" onClick={() => handleDelete(row.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        )}
      </Table>
      {displayData && (
        <TablePagination
          size="small"
          rowsPerPageOptions={[-1]}
          component="div"
          count={files.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}

      {!displayData && !loading && <EmptyData />}

      {loading && <Loading />}
    </>
  );
};
