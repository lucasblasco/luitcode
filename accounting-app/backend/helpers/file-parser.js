let fs = require("fs");
const moment = require("moment");
const configurations = require("../configurations/file-parse.json");

const fileParser = (file) => {
  const path = `./tmp/${file.filename}`;
  try {
    const lines = fs.readFileSync(path, "utf8").toString().split("\r\n");

    const vouchers = [];

    for (let index = 0; index < lines.length; index++) {
      if (lines[index] !== "") {
        vouchers.push(parseLine(lines[index]));
      }
    }

    fs.unlinkSync(path);
    return vouchers;
  } catch (error) {
    throw error;
  }
};

const parseLine = (line) => {
  var data = new Object();
  let currentIndex = 0;

  configurations.forEach((configuration) => {
    const value = line.substring(currentIndex, configuration.lenght + currentIndex);

    data[configuration.name] = formatValue(value, configuration.type);
    currentIndex += configuration.lenght;
  });

  return data;
};

const formatValue = (value, type) => {
  switch (type) {
    case "number":
      return Number(value);
    case "decimal":
      const auxValue = `${value.substring(0, 13)}.${value.substring(13, 15)}`;
      return parseFloat(auxValue);
    case "date":
      return moment(value).format("YYYY-MM-DD");
    default:
      return value.toString().trim().replace(/^0+/, "");
  }
};

module.exports = { fileParser };
