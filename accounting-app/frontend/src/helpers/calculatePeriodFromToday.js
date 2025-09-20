import moment from "moment";

export const calculatePeriodFromToday = (type) => {
  let fromDate;
  let toDate;

  switch (type) {
    case "month":
      fromDate = moment().startOf("month");
      toDate = moment();
      break;

    case "lastMonth":
      fromDate = moment().subtract(1, "month").startOf("month");
      toDate = moment().subtract(1, "month").endOf("month");
      break;

    case "year":
      fromDate = moment().startOf("year");
      toDate = moment();
      break;
    default:
      fromDate = moment().startOf("month");
      toDate = moment();
      break;
  }

  return {
    fromDate,
    toDate,
  };
};
