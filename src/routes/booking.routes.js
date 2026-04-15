import express from "express";
import { bookSeat, myBookings } from "../controllers/booking.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/book", authMiddleware, bookSeat);
router.get("/my-bookings", authMiddleware, myBookings);

export default router;