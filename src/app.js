import express from "express";
import authRoutes from "./routes/auth.routes.js";
import bookingRoutes from "./routes/booking.routes.js";

const app = express();

app.use(express.json());

app.use("/auth", authRoutes);
app.use("/booking", bookingRoutes);

export default app;