const { Schema, model } = require("mongoose");
const { voucherTypes, documentTypes } = require("../constants/afip.constants");

const VoucherSchema = Schema({
  registerDate: {
    type: Date,
    required: true,
  },
  type: {
    type: Number,
    required: true,
  },
  salePoint: {
    type: Number,
    required: true,
  },
  number: {
    type: Number,
    required: true,
  },
  documentType: {
    type: Number,
    required: false,
  },
  documentNumber: {
    type: String,
    required: false,
  },
  businessName: {
    type: String,
    required: false,
  },
  total: {
    type: Number,
    required: true,
  },
  net: {
    type: Number,
    required: false,
  },
  perceptionsUncategorized: {
    type: Number,
    required: false,
  },
  exemptOperations: {
    type: Number,
    required: false,
  },
  perceptionsIIBB: {
    type: Number,
    required: false,
  },
  perceptionsMunicipalTaxes: {
    type: Number,
    required: false,
  },
  perceptionsInternalTaxes: {
    type: Number,
    required: false,
  },
  curencyType: {
    type: String,
    required: false,
  },
  exchangeRate: {
    type: Number,
    required: false,
  },
  vatQuantity: {
    type: Number,
    required: false,
  },
  operationCode: {
    type: String,
    required: false,
  },
  otherTaxes: {
    type: Number,
    required: false,
  },
  dueDatetime: {
    type: Date,
    required: false,
  },
  dueDatetime: {
    type: Date,
    required: false,
  },
  customer: {
    type: Schema.Types.ObjectId,
    ref: "Customer",
  },
  file: {
    type: Schema.Types.ObjectId,
    ref: "File",
  },
});

VoucherSchema.method("toJSON", function () {
  const { _id, __v, ...object } = this.toObject();
  object.id = _id;
  object.comprobante = voucherTypes[object.type];
  object.documento = documentTypes[object.documentType];
  return object;
});

module.exports = model("Voucher", VoucherSchema);
