const handleSuccessResponse = (res, statusCode, jsonResponse) => {
  res.status(statusCode).json({
    ok: true,
    data: jsonResponse,
  });
};

const handleFailResponse = (res, statusCode, message) => {
  res.status(statusCode).json({
    ok: false,
    message: message.message,
  });
};

module.exports = { handleSuccessResponse, handleFailResponse };
