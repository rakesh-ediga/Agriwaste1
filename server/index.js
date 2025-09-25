const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const aiRoutes = require("./routes/ai");
dotenv.config();

const app = express();
app.use(express.json());
app.use("/api/ai", aiRoutes);

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB connected!"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

app.listen(8080, () => {
  console.log("🚀 Server running on http://localhost:8080");
});
