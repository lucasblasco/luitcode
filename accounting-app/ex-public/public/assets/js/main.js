const form = document.getElementById("form");
const showDataButton = document.getElementById("show-data");
const uploadDataButton = document.getElementById("upload-data");
const contentData = document.getElementById("content-data");
const contentForm = document.getElementById("content-form");

contentForm.style.display = "none";

const fillTable = (data) => {
  if (data && Object.keys(data).length === 0) {
    return;
  }

  const table = document.querySelector("tbody");

  data.invoices.forEach((invoice) => {
    table.appendChild(addRow(invoice));
  });

  const rowTotals = document.createElement("tr");

  const colSpanTotal = document.createElement("td");
  colSpanTotal.setAttribute("colspan", 6);
  colSpanTotal.innerHTML = "<b>TOTAL</b>";
  rowTotals.appendChild(colSpanTotal);

  const colTotal = document.createElement("td");
  colTotal.classList.add("text-end");
  colTotal.innerHTML = `<b>$ ${parseFloat(data.total).toFixed(2)}</b>`;
  rowTotals.appendChild(colTotal);

  table.appendChild(rowTotals);
};

if (localStorage.getItem("data") != null) {
  const data = JSON.parse(localStorage.getItem("data"));
  fillTable(data);
}

const submitForm = async (e) => {
  e.preventDefault();
  const name = document.getElementById("name");
  const files = document.getElementById("file");
  const formData = new FormData();
  formData.append("name", name.value);
  formData.append("files", files.files[0]);

  const response = await fetch("http://localhost:4000/api/files/upload", {
    method: "POST",
    body: formData,
  });

  const isJson = response.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await response.json() : null;

  if (!response.ok) {
    throw Error(`${response.status} ${response.statusText}`);
  }

  localStorage.setItem("data", JSON.stringify(data));
  fillTable(data);
  return false;
};

form.addEventListener("submit", submitForm);

showDataButton.addEventListener("click", () => {
  contentData.style.display = "block";
  contentForm.style.display = "none";
});

uploadDataButton.addEventListener("click", () => {
  contentData.style.display = "none";
  contentForm.style.display = "block";
});

function addCol(text, align) {
  const col = document.createElement("td");
  col.classList.add(align);
  col.appendChild(document.createTextNode(text));
  return col;
}

function addRow(invoice) {
  const row = document.createElement("tr");
  row.appendChild(addCol(invoice.fecha_de_comprobante, "text-start"));
  row.appendChild(addCol(invoice.comprobante, "text-center"));
  row.appendChild(
    addCol(`${addZerosLeft(invoice.punto_de_venta, "00000")}${addZerosLeft(invoice.numero_de_comprobante, "00000000")}`, "text-center")
  );
  row.appendChild(addCol(invoice.documento, "text-center"));
  row.appendChild(addCol(invoice.numero_de_identificacion, "text-center"));
  row.appendChild(addCol(invoice.razon_social, "text-start"));
  row.appendChild(addCol(`$ ${parseFloat(invoice.total).toFixed(2)}`, "text-end"));
  return row;
}

function addZerosLeft(text, mask) {
  return text.toString().replace(/\d+/g, function (m) {
    return mask.substr(m.length - 1) + m;
  });
}

(function () {
  "use strict";

  feather.replace({ "aria-hidden": "true" });

  // Graphs
  var ctx = document.getElementById("myChart");
  // eslint-disable-next-line no-unused-vars
  var myChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      datasets: [
        {
          data: [15339, 21345, 18483, 24003, 23489, 24092, 12034],
          lineTension: 0,
          backgroundColor: "transparent",
          borderColor: "#007bff",
          borderWidth: 4,
          pointBackgroundColor: "#007bff",
        },
      ],
    },
    options: {
      scales: {
        yAxes: [
          {
            ticks: {
              beginAtZero: false,
            },
          },
        ],
      },
      legend: {
        display: false,
      },
    },
  });
})();
