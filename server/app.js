import express from "express";
import cors from "cors";
import formRoutes from "./routes/form.routes.js";
import responseRoutes from "./routes/response.routes.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/forms", formRoutes);
app.use("/api/responses", responseRoutes);

// Test Route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

export default app;