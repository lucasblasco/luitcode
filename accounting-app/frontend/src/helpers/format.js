import currency from "currency.js";
import moment from "moment";
import "moment/locale/es";
moment.locale("es");

export const moneyFormat = (num) => {
  return currency(num, { separator: ".", decimal: ",", precision: 2 }).format();
  //return `$${num.toFixed(2)}`;
};

export const dateFormat = (date) => {
  return moment(date).format("L");
};

export const dateFormatToServer = (date) => {
  return moment(date);
};

export const dateFullFormat = (date) => {
  return `${dateFormat(date)} ${moment(date).format("LT")}`;
};
