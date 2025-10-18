import express from "express";
import jewelryRoutes from "./routes/jewelryRoutes";
import { setupSwagger } from './config/swagger';

// create express app
const app = express();
app.use(express.json());
// jewelry routes
app.use("/api/jewelry", jewelryRoutes);

// main route
app.get("/", (req, res) => {
  res.json({ message: "💎 Welcome to Ethereal Jewelry API!" });
});

// Swagger setup
setupSwagger(app);

export { app }; 