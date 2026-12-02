import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";
import type { ICreateBooking } from "./booking.interface.js";


const createBookingDB = async(payload: ICreateBooking, attendeeId: number)=>{
    // find event
    const eventResult = await pool.query(
        `SELECT * FROM events WHERE id = $1`,
        [payload.event_id]
    );

    if(eventResult.rows.length === 0){
        throw new AppError(404, "Event not found");
    }

    const event = eventResult.rows[0];

    // check own event
    if(event.organizer_id === attendeeId ){
        throw new AppError(403, "You cannot book your own event");
    }

    // check event date
    if(new Date(event.date) < new Date()){
        throw new AppError(400, "Event has already passed");
    }

    // Check tickets
    if(payload.tickets_booked <= 0){
        throw new AppError(400, "Invalid ticket quantity");
    }

    if(event.available_seats < payload.tickets_booked){
        throw new AppError(400, "Not enough available seats");
    }

    // calculate price
    const totalPrice = Number(event.price) * payload.tickets_booked;

    // update seats
    await pool.query(
        `UPDATE events SET available_seats = available_seats - $1, updated_at = NOW() WHERE id = $2`,
        [payload.tickets_booked, payload.event_id]
    );

    // create booking
    const result = await pool.query(
        `INSERT INTO bookings (event_id, attendee_id, tickets_booked, total_price)
        VALUES ($1, $2, $3, $4) RETURNING *`,
        [payload.event_id, attendeeId, payload.tickets_booked, totalPrice]
    );

    return result.rows[0];
};

const getAllBookingsDB = async(userId: number) => {
    const result = await pool.query(
        `SELECT b.id,
        json_build_object('id', e.id, 'title', e.title, 'date', e.date, 'location', e.location) AS event,
        b.tickets_booked, b.total_price, b.status, b.created_at
        FROM bookings b
        JOIN events e ON b.event_id = e.id
        WHERE b.attendee_id = $1
        ORDER BY b.created_at DESC`,
        [userId]
    );

    return result.rows;
};

const cancelBookingDB = async(bookingId: number, userId: number)=>{
    // find booking
    const bookingResult = await pool.query(
        `SELECT * FROM bookings WHERE id = $1`,
        [bookingId]
    );

    if(bookingResult.rows.length === 0){
        throw new AppError(404, "Booking not found");
    }

    const booking = bookingResult.rows[0];

    // Check owner
    if(booking.attendee_id !== userId){
        throw new AppError(403, "You cannot cancel this booking");
    }

    // Check status
    if(booking.status === "cancelled"){
        throw new AppError(409, "Booking already cancelled");
    }

    // find event date
    const eventResult = await pool.query(
        `SELECT date FROM events WHERE id = $1`,
        [booking.event_id]
    );

    if(new Date(eventResult.rows[0].date) <= new Date()){
        throw new AppError(400, "Event has already passed");
    }

    // cancel booking
    const result = await pool.query(
        `UPDATE bookings
        SET status = 'cancelled', updated_at = NOW()
        WHERE id = $1
        RETURNING *`,
        [bookingId]
    );

    // update available_seats
    await pool.query(
        `UPDATE events
        SET available_seats = available_seats + $1, updated_at = NOW()
        WHERE id = $2`,
        [booking.tickets_booked, booking.event_id]
    );

    return result.rows[0];
};

export const bookingService = {
    createBookingDB,
    getAllBookingsDB,
    cancelBookingDB,
};