const controllerResponse = async (res, jsonResponse, successStatusCode) => {
  try {
    const status = jsonResponse.ok ? successStatusCode : 400;
    res.status(status).json(jsonResponse);
  } catch (error) {
    res.status(500).json({
      ok: false,
      errors: "Disculpe, ha ocurrido un error",
    });
  }
};

module.exports = { controllerResponse };
