const { controllerResponse } = require("../helpers/controllerResponse");
const { customerSearcher } = require("../services/customers/customerSearcher");
const { customerFinder } = require("../services/customers/customerFinder");
const { customerCreator } = require("../services/customers/customerCreator");
const { customerUpdater } = require("../services/customers/customerUpdater");
const { customerRemover } = require("../services/customers/customerRemover");

const getAllCustomers = async (req, res) => {
  try {
    const jsonResponse = await customerSearcher(req.uid);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

const getCustomer = async (req, res) => {
  try {
    const jsonResponse = await customerFinder(req.params.id);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

const createCustomer = async (req, res) => {
  try {
    const customer = {
      ...req.body,
      user: req.uid,
    };
    const jsonResponse = await customerCreator(customer);
    return controllerResponse(res, jsonResponse, 201);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

const updateCustomer = async (req, res) => {
  try {
    const jsonResponse = await customerUpdater(req.params.id, req.body);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

const deleteCustomer = async (req, res) => {
  try {
    const jsonResponse = await customerRemover(req.params.id);
    return controllerResponse(res, jsonResponse, 200);
  } catch (error) {
    return controllerResponse(res, error, 500);
  }
};

module.exports = { getAllCustomers, getCustomer, createCustomer, updateCustomer, deleteCustomer };
