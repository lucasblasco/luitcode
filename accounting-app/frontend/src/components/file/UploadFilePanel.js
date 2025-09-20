import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import { fileStartUpload, fileSelected, fileClearSelection } from "../../actions/uploadFile";
import { SelectCustomerForm } from "./SelectCustomerForm";
import { UploadFile } from "./UploadFile";
import { Title } from "../ui/Title";
import { customerClearActive } from "../../actions/customer";
import { Loading } from "../ui/Loading";

const steps = ["Seleccionar el cliente", "Seleccionar el archivo"];

export const UploadFilePanel = () => {
  const dispatch = useDispatch();
  const { activeCustomer } = useSelector((state) => state.customer);
  const { selectedFile, loading, lastResultInserted, lastResultTotal } = useSelector((state) => state.file);
  const [activeStep, setActiveStep] = useState(0);
  const [currentFile, setCurrentFile] = useState(null);

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return <SelectCustomerForm />;
      case 1:
        return <UploadFile handleSelectFile={handleSelectFile} fileName={currentFile?.name} />;
      default:
        throw new Error("Paso desconocido");
    }
  };

  const handleNext = () => {
    setActiveStep(activeStep + 1);
    if (activeStep === steps.length - 1) {
      dispatch(fileStartUpload(currentFile, activeCustomer.id));
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const handleSelectFile = (event) => {
    setCurrentFile(event.target.files[0]);
    dispatch(fileSelected(event.target.files[0]));
  };

  const handleReset = () => {
    setActiveStep(0);
    setCurrentFile(null);
    dispatch(customerClearActive());
    dispatch(fileClearSelection());
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Title>Subir archivo</Title>
        <Box></Box>
      </Box>
      <Divider sx={{ marginBottom: 1 }} />
      <Container component="main" maxWidth="sm" sx={{ mb: 4, minHeight: "50vh" }}>
        <Paper variant="outlined" sx={{ my: { xs: 3, md: 6 }, p: { xs: 2, md: 3 } }}>
          <Typography component="h1" variant="h4" align="center">
            Procesar archivo
          </Typography>
          <Stepper activeStep={activeStep} sx={{ pt: 3, pb: 5 }}>
            {!loading ? (
              steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))
            ) : (
              <Box
                sx={{
                  marginTop: 1,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Typography variant="h5" gutterBottom>
                  Procesando... espere por favor...
                </Typography>
              </Box>
            )}
          </Stepper>
          <>
            {activeStep === steps.length ? (
              !loading ? (
                <Box
                  sx={{
                    marginTop: 1,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Typography variant="h5" gutterBottom>
                    Archivo procesado correctamente
                  </Typography>
                  <Typography variant="subtitle1">Ahora podés ver estos comprobantes</Typography>
                  <Typography variant="subtitle1">Total de registros: {lastResultTotal} </Typography>
                  <Typography variant="subtitle2">Total nuevos: {lastResultInserted} </Typography>
                  <Typography variant="subtitle2">Total existentes: {lastResultTotal - lastResultInserted} </Typography>
                  <Button onClick={handleReset} sx={{ mt: 3, ml: 1 }}>
                    Procesar otro archivo
                  </Button>
                </Box>
              ) : (
                <Loading />
              )
            ) : (
              <>
                {getStepContent(activeStep)}
                <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                  {activeStep !== 0 && (
                    <Button onClick={handleBack} sx={{ mt: 3, ml: 1 }}>
                      Atrás
                    </Button>
                  )}

                  <Button
                    variant="contained"
                    onClick={handleNext}
                    sx={{ mt: 3, ml: 1 }}
                    disabled={(activeStep === 0 && !activeCustomer) || (activeStep === 1 && !selectedFile)}
                  >
                    {activeStep === steps.length - 1 ? "Subir" : "Siguiente"}
                  </Button>
                </Box>
              </>
            )}
          </>
        </Paper>
      </Container>
    </>
  );
};
