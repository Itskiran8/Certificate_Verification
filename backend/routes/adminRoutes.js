const router = require("express").Router();
const Admin = require("../models/Admin");

router.post("/login", async (req, res) => {
  const { username, password } = req.body;

  const admin = await Admin.findOne({ username });

  if (!admin) {
    return res.status(400).json({ message: "Admin not found" });
  }

  if (admin.password !== password) {
    return res.status(400).json({ message: "Wrong password" });
  }

  res.json({
    message: "Login successful",
    _id: admin._id
  });
});

// remove


const { getAdminStats } = require("../controllers/adminController");

router.get("/stats", getAdminStats);

module.exports = router;
// 

module.exports = router;