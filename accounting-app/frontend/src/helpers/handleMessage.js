import Swal from "sweetalert2";

export const handleErrorMessage = (message) => {
  Swal.fire({
    title: "Oops...",
    text: message,
    icon: "error",
    confirmButtonText: "Cerrar",
    confirmButtonColor: "#237A4D",
  });
};

export const handleSuccessMessage = (message) => {
  Swal.fire({
    title: "Éxito",
    text: message,
    icon: "success",
    confirmButtonText: "Cerrar",
    confirmButtonColor: "#237A4D",
  });
};
