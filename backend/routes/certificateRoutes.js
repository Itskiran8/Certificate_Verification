const express = require("express");

const router = express.Router();

const multer = require("multer");

const certificateController =
require("../controllers/certificateController");

const Certificate =
require("../models/Certificate");


// MULTER
const upload = multer({
    dest: "uploads/"
});


// Upload Excel
router.post(
    "/upload",
    upload.single("file"),
    certificateController.uploadExcel
);


// Get certificate by ID
router.get(
    "/:id",
    certificateController.getCertificate
);


// Get all certificates
router.get(
    "/",
    certificateController.getAllCertificates
);


// Delete certificate
router.delete(
    "/:id",
    certificateController.deleteCertificate
);


// USER CERTIFICATES
router.get("/user/:name", async (req, res) => {

    try {

        const certificates =
            await Certificate.find({

                studentName: req.params.name

            });

        res.json(certificates);

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
});


module.exports = router;