const express = require("express");
const multer = require("multer");
const upload = multer({ dest: "tmp/" });
const router = express.Router();
const { checkJwt } = require("../middlewares/checkJwt");

const { uploadFile, getAll, deleteFile } = require("../controllers/files");

router.use(checkJwt);

router.get("/", getAll);
router.post("/", upload.array("files"), uploadFile);
router.delete("/:id", deleteFile);

module.exports = router;
