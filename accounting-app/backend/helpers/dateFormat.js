const moment = require("moment");

export const localDateOnly = function (d) {
  if (d == undefined) {
    d = new Date();
  } // current date/time
  return Number(moment(d).tz("America/Argentina/Buenos_Aires").format("YYYYMMDD"));
};
