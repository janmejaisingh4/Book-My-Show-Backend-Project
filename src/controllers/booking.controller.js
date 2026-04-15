import { createBooking, getUserBookings } from "../queries/booking.query.js";

export const bookSeat = async (req, res) => {
  const { movieId, seatNumber, showTime } = req.body;

  try {
    const result = await createBooking(
      req.user.userId,
      movieId,
      seatNumber,
      showTime
    );

    res.status(201).json({
      message: "Seat booked successfully",
      booking: result.rows[0],
    });

  } catch (err) {
    if (err.code === "23505") {
      return res.status(400).json({
        message: "Seat already booked",
      });
    }

    res.status(500).json({ message: "Server error" });
  }
};

export const myBookings = async (req, res) => {
  const result = await getUserBookings(req.user.userId);
  res.json(result.rows);
};