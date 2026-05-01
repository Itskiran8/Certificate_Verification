const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const certificateRoutes = require("./routes/certificateRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/certificates", certificateRoutes);
// 
app.use("/api/admin", require("./routes/adminRoutes"));

// 

app.listen(5000, () => {
  console.log("Server running on port 5000");
});


// remove
app.use("/api/admin", require("./routes/adminRoutes"));
// 

// 
const userRoutes = require("./routes/userRoutes");

app.use("/api/users", userRoutes);
// 

