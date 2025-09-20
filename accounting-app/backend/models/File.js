const { Schema, model } = require("mongoose");

const FileSchema = Schema({
  registerDate: {
    type: Date,
    default: Date.now,
  },
  name: {
    type: String,
    required: false,
  },
  count: {
    type: Number,
    required: true,
  },
  size: {
    type: String,
    required: true,
  },
  customer: {
    type: Schema.Types.ObjectId,
    ref: "Customer",
  },
});

FileSchema.method("toJSON", function () {
  const { _id, __v, ...object } = this.toObject();
  object.id = _id;
  return object;
});

module.exports = model("File", FileSchema);
