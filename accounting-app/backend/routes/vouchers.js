const express = require("express");
const router = express.Router();
const { checkJwt } = require("../middlewares/checkJwt");
const { getAllVouchers } = require("../controllers/vouchers");

router.use(checkJwt);

router.get("/", getAllVouchers);

module.exports = router;
