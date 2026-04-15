import { pool } from "../config/db.js";

export const createBooking = (userId, movieId, seatNumber, showTime) => {
  return pool.query(
    `INSERT INTO bookings (user_id, movie_id, seat_number, show_time)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [userId, movieId, seatNumber, showTime]
  );
};

export const getUserBookings = (userId) => {
  return pool.query(
    "SELECT * FROM bookings WHERE user_id = $1",
    [userId]
  );
};