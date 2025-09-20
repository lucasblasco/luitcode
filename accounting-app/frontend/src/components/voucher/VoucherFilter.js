import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import moment from "moment";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import DirectionsIcon from "@mui/icons-material/Directions";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CalendarViewMonthTwoToneIcon from "@mui/icons-material/CalendarViewMonthTwoTone";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import FilterAltOffIcon from "@mui/icons-material/FilterAltOff";

import { DateInput } from "../custom/DateInput";
import { CustomSelect } from "../custom/CustomSelect";
import { filterChange, filterClear } from "../../actions/voucher";
import { calculatePeriodFromToday } from "../../helpers/calculatePeriodFromToday";

const FilterBar = styled(Box)`
  padding: 0 1rem;
  height: 2.5rem;
`;

const FilterButton = styled(Button)`
  display: flex;
  align-content: center;
  font-size: 10px;
  text-align: center;
  margin: auto;
`;

const SalePoint = styled(TextField)`
  width: 4rem;
`;

export const VoucherFilter = ({ handleSearch }) => {
  const dispatch = useDispatch();
  const salePointText = useRef(null);
  const { customers } = useSelector((state) => state.customer);
  const { loading } = useSelector((state) => state.voucher);
  const [selectCustomer, setSelectCustomer] = useState("");
  const [defaultFromDate, setDefaultFromDate] = useState(null);
  const [defaultToDate, setDefaultToDate] = useState(null);

  const customersToSelect = customers.map((customer) => ({ id: customer.id, name: customer.businessName })) || null;

  const fromDateChange = (value) => {
    dispatch(filterChange({ name: "fromDate", value }));
  };

  const toDateChange = (value) => {
    dispatch(filterChange({ name: "toDate", value }));
  };

  const customerHandleChange = (event) => {
    const id = event.target.value;
    setSelectCustomer(id);
    dispatch(filterChange({ name: "customerId", value: id }));
  };

  const salePointHandleChange = (event) => {
    const nro = event.target.value;
    dispatch(filterChange({ name: "salePoint", value: nro }));
  };

  const setPeriod = (type) => {
    const { fromDate, toDate } = calculatePeriodFromToday(type);
    setDefaultFromDate(moment(fromDate).format("YYYY-MM-DD"));
    setDefaultToDate(moment(toDate).format("YYYY-MM-DD"));
  };

  const handleCleanFilter = () => {
    setDefaultFromDate(null);
    setDefaultToDate(null);
    setSelectCustomer("");
    salePointText.current.value = null;
    dispatch(filterClear());
  };

  return (
    <FilterBar sx={{ display: "flex", alignItems: "baseline", marginBottom: "15px" }}>
      <Typography variant="h7" noWrap component="div" sx={{ display: { xs: "none", sm: "block" } }}>
        FILTROS
      </Typography>

      <Box sx={{ display: "flex", alignItems: "center", marginLeft: "30px", gap: { xs: "20px", md: "30px", lg: "40px" } }}>
        <CustomSelect
          label="Cliente"
          name="customer"
          selectedValue={selectCustomer}
          onChange={customerHandleChange}
          values={customersToSelect}
        />
        <SalePoint
          size="small"
          label="Pto. venta"
          variant="standard"
          onChange={salePointHandleChange}
          type="number"
          inputProps={{
            step: 1,
            min: 1,
            max: 100,
            pattern: "[0-9]*",
          }}
          inputRef={salePointText}
        />
        <DateInput label="Fecha desde" name="fromDate" handleDateChange={fromDateChange} externalValue={defaultFromDate} />
        <DateInput label="Fecha hasta" name="toDate" handleDateChange={toDateChange} externalValue={defaultToDate} />
        <Box sx={{ display: "flex", alignItems: "center", gap: { xs: "2px", md: "3px", lg: "5px" } }}>
          <FilterButton variant="text" startIcon={<CalendarTodayIcon />} onClick={() => setPeriod("month")}>
            Mes actual
          </FilterButton>
          <FilterButton variant="text" startIcon={<CalendarMonthIcon />} onClick={() => setPeriod("lastMonth")}>
            Mes pasado
          </FilterButton>
          <FilterButton variant="text" startIcon={<CalendarViewMonthTwoToneIcon />} onClick={() => setPeriod("year")}>
            Año actual
          </FilterButton>
          <FilterButton variant="text" startIcon={<FilterAltOffIcon />} onClick={handleCleanFilter}>
            Limpiar
          </FilterButton>
        </Box>
        <Button
          variant="text"
          endIcon={<DirectionsIcon />}
          sx={{ mr: 2 }}
          onClick={handleSearch}
          disabled={selectCustomer === "" || loading}
        >
          Mostrar
        </Button>
      </Box>

      <Box sx={{ flexGrow: 1 }} />
    </FilterBar>
  );
};

VoucherFilter.propTypes = {
  handleSearch: PropTypes.func.isRequired,
};
