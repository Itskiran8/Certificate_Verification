const express = require("express");
const router = express.Router();

const multer = require("multer");
const certificateController = require("../controllers/certificateController");

const upload = multer({ dest: "uploads/" });

// Upload Excel
router.post("/upload", upload.single("file"), certificateController.uploadExcel);

// Get certificate by ID
router.get("/:id", certificateController.getCertificate);

// Get all certificates
router.get("/", certificateController.getAllCertificates);

// Delete certificate
router.delete("/:id", certificateController.deleteCertificate);

module.exports = router;