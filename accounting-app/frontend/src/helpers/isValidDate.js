import moment from "moment";

export const isValidDate = (date) => {
  if (!date) {
    return false;
  }

  const stringDate = String(date);

  if (stringDate === "YYYY-MM-DD") {
    return true;
  }

  if (stringDate.length !== 10) {
    return false;
  }

  const year = stringDate.substring(0, 4);
  if (year <= 0 || year > Date().year) {
    return false;
  }

  const month = stringDate.substring(5, 7);
  if (month <= 0 || month > 12) {
    return false;
  }

  const day = stringDate.substring(8, 10);
  if (day <= 0 || day > moment(date).endOf("month").daysInMonth()) {
    return false;
  }

  return true;
};
