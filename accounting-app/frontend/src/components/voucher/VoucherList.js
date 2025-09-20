import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useDispatch, useSelector } from "react-redux";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TablePagination from "@mui/material/TablePagination";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import RefreshIcon from "@mui/icons-material/Refresh";

import { moneyFormat, dateFormat } from "../../helpers/format";
import { vouchersLoading, vouchersClearAll, filterClear } from "../../actions/voucher";
import { VoucherFilter } from "./VoucherFilter";
import { Title } from "../ui/Title";
import { Loading } from "../ui/Loading";
import { EmptyData } from "../ui/EmptyData";

const Header = styled(Box)`
  display: flex;
`;

const Separator = styled(Box)`
  flex-grow: 1;
`;

const TotalText = styled.b`
  font-size: 1rem;
`;

export const VoucherList = () => {
  const dispatch = useDispatch();
  const { vouchers, filters, total, loading } = useSelector((state) => state.voucher);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const displayData = vouchers.length > 0 && !loading;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const handleSearch = () => {
    dispatch(vouchersLoading(filters));
  };

  const handleRefresh = () => {
    dispatch(vouchersLoading(filters));
  };

  useEffect(() => {
    dispatch(vouchersClearAll());
    dispatch(filterClear());
  }, [dispatch]);

  return (
    <>
      <Header>
        <Title>Comprobantes</Title>
        <Separator />
        <Button variant="text" startIcon={<RefreshIcon />} sx={{ mr: 2 }} onClick={handleRefresh} disabled={!displayData}>
          Actualizar
        </Button>
      </Header>
      <Divider sx={{ marginBottom: 1 }} />
      <VoucherFilter handleSearch={handleSearch} />
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Fecha</TableCell>
            <TableCell>Comprobante</TableCell>
            <TableCell>Pto. vta</TableCell>
            <TableCell>Nro</TableCell>
            <TableCell>Tipo documento</TableCell>
            <TableCell>Nro identificación</TableCell>
            <TableCell>Razón social</TableCell>
            <TableCell align="right">Total</TableCell>
          </TableRow>
        </TableHead>

        {displayData && (
          <TableBody>
            {vouchers.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
              <TableRow key={row.id}>
                <TableCell>{row.registerDate.substring(0, 10)}</TableCell>
                <TableCell>{row.comprobante}</TableCell>
                <TableCell>{row.salePoint}</TableCell>
                <TableCell>{row.number}</TableCell>
                <TableCell>{row.documento}</TableCell>
                <TableCell>{row.documentNumber}</TableCell>
                <TableCell>{row.businessName}</TableCell>
                <TableCell align="right">{moneyFormat(row.total)}</TableCell>
              </TableRow>
            ))}

            <TableRow>
              <TableCell colSpan={7}>
                <TotalText>Total general</TotalText>
              </TableCell>
              <TableCell align="right">
                <TotalText>{moneyFormat(total ?? 0)}</TotalText>
              </TableCell>
            </TableRow>
          </TableBody>
        )}
      </Table>
      {displayData && (
        <TablePagination
          size="small"
          rowsPerPageOptions={[-1]}
          component="div"
          count={vouchers.length}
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
