const { controllerResponse } = require("../helpers/controllerResponse");
const { fileUploader } = require("../services/files/fileUploader");
const { fileSearcher } = require("../services/files/filesSearcher");
const { fileRemover } = require("../services/files/fileRemover");

const uploadFile = async (req, res) => {
  try {
    const jsonResponse = await fileUploader(req.files[0], req.body.customerId);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

const getAll = async (req, res) => {
  try {
    const { customerId } = req.query;
    const jsonResponse = await fileSearcher(customerId);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

const deleteFile = async (req, res) => {
  try {
    const jsonResponse = await fileRemover(req.params.id);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

module.exports = { uploadFile, getAll, deleteFile };
