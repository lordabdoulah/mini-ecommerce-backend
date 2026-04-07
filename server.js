const express = require("express");
const app = express();
const productRoutes = require("./routes/productRoutes");
const usersRoutes = require("./routes/usersRoutes");
const { errorHandler } = require("./middlewares/errorMiddleware");


app.use("/api/products", productRoutes);
app.use("/api/users", usersRoutes);
app.use(express.json());
require("dotenv").config();
const connectDB = require("./config/db");

connectDB();



app.get("/", (req, res) => {
  res.send("API is running...");
});
app.use(errorHandler);
app.listen(5000, () => {
  console.log("Server running on port 5000");
});