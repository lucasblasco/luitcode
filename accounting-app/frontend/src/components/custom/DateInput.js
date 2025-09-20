import React, { useEffect, forwardRef } from "react";
import PropTypes from "prop-types";
import { IMaskInput } from "react-imask";
import Input from "@mui/material/Input";
import InputLabel from "@mui/material/InputLabel";
import InputAdornment from "@mui/material/InputAdornment";
import FormControl from "@mui/material/FormControl";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import { isValidDate } from "../../helpers/isValidDate";

const TextMaskCustom = forwardRef(function DateInput(props, ref) {
  const { onChange, ...other } = props;
  return (
    <IMaskInput
      {...other}
      mask="0000-00-00"
      inputRef={ref}
      onAccept={(value) => onChange({ target: { name: props.name, value } })}
      overwrite
    />
  );
});

export const DateInput = ({ label, externalValue, handleDateChange }) => {
  const [values, setValues] = React.useState({
    textmask: "YYYY-MM-DD",
  });

  let showError = false;

  useEffect(() => {
    setValues({ textmask: externalValue });
  }, [externalValue, setValues]);

  const handleChange = (event) => {
    const newValue = {
      ...values,
      [event.target.name]: event.target.value,
    };
    setValues(newValue);

    if (isValidDate(newValue.textmask)) {
      handleDateChange(newValue.textmask);
      showError = false;
    } else {
      showError = true;
    }
  };

  return (
    <FormControl label="Standard" variant="standard" sx={{ maxWidth: "140px" }}>
      <InputLabel htmlFor="formatted-text-mask-input">{label}</InputLabel>
      <Input
        value={values.textmask}
        placeholder={values.textmask}
        onChange={handleChange}
        name="textmask"
        id="formatted-text-mask-input"
        inputComponent={TextMaskCustom}
        startAdornment={
          <InputAdornment position="start">
            <CalendarMonthIcon />
          </InputAdornment>
        }
        error={showError}
      />
    </FormControl>
  );
};

DateInput.propTypes = {
  label: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  externalValue: PropTypes.string,
  handleDateChange: PropTypes.func.isRequired,
};
