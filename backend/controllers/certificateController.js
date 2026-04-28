const XLSX = require("xlsx");
const Certificate = require("../models/Certificate");

exports.uploadExcel = async (req, res) => {
  try {

    const workbook = XLSX.readFile(req.file.path);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);

    await Certificate.insertMany(data);

    res.json({ message: "Excel uploaded successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getCertificate = async (req, res) => {
  const cert = await Certificate.findOne({ certificateId: req.params.id });

  if (!cert) {
    return res.status(404).json({ message: "Certificate not found" });
  }

  res.json(cert);
};

exports.getAllCertificates = async (req, res) => {
  const data = await Certificate.find();
  res.json(data);
};

exports.deleteCertificate = async (req, res) => {
  await Certificate.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted successfully" });
};