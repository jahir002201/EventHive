import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";
import type { ICreateEvent, IUpdateEvent } from "./event.interface.js";


const createEventDB = async(payload: ICreateEvent, organizerId: number)=>{
    // Validate total seats
    if(payload.total_seats <= 0){
        throw new AppError(400, "Total seats must be greater than 0");
    }

    // Validate price
    if(payload.price < 0){
        throw new AppError(400, "Price cannot be negative");
    }
    const result = await pool.query(
        `INSERT INTO events (title, description, category, date, location, total_seats, available_seats, price, organizer_id)
        VALUES ($1,$2,$3,$4,$5,$6,$6,$7,$8) RETURNING * `,
        [payload.title,payload.description,payload.category,payload.date,payload.location,payload.total_seats,payload.price,organizerId]
    );

    if(!result.rows.length){
        throw new AppError(500, "Failed to create event");
    }

    return result.rows[0];
};

const getAllEventDB = async(search?: string)=>{
    const result = await pool.query(
        `SELECT * FROM events WHERE title ILIKE $1 OR description ILIKE $1
        ORDER BY created_at DESC`,
        [`%${search || ""}%`]
    );

    return result.rows;
};

const getSingleEventDB = async(id: number)=>{

    if(!Number.isInteger(id) || id <= 0){
        throw new AppError(400, "Invalid event ID");
    }

    const result = await pool.query(
        `SELECT
        e.id, e.title, e.description, e.category, e.date, e.location, e.total_seats, e.available_seats, e.price, e.organizer_id,
        json_build_object('id', u.id, 'name', u.name, 'email', u.email) AS organizer,
        e.created_at, e.updated_at
        FROM events e
        JOIN users u ON e.organizer_id = u.id WHERE e.id = $1`,
        [id]
    );

    if(!result.rows.length){
        throw new AppError(404, "Event not found");
    }

    return result.rows[0];
};

const updateEventDB = async(id: number, organizerId: number, payload: IUpdateEvent)=>{
    //id check
    if(!Number.isInteger(id) || id <= 0){
        throw new AppError(400, "Invalid event ID");
    }
    // check event
    const event = await pool.query(
        `SELECT * FROM events WHERE id = $1`,
        [id]
    );

    if(!event.rows.length){
        throw new AppError(404, "Event not found");
    }

    // check owner
    if(event.rows[0].organizer_id !== organizerId){
        throw new AppError(403, "You are not the owner");
    }

    // check empty body
    const fields = Object.keys(payload);
    if(!fields.length){
        throw new AppError(400, "At least one field is required");
    }

    // check valid fields
    const allowed = ["title", "description", "category", "date", "location", "total_seats", "price"];

    if(fields.some(field => !allowed.includes(field))){
        throw new AppError(400, "Invalid field");
    }

    // dynamic UPDATE query
    const values = Object.values(payload);

    const setQuery = fields.map((field, index) => `${field} = $${index + 1}`);

    if(payload.total_seats !== undefined &&(!Number.isInteger(payload.total_seats) || payload.total_seats <= 0)){
        throw new AppError(400, "total_seats must be a positive integer");
    }

    // update available seats
    if(payload.total_seats !== undefined){
        const sold = await pool.query(
            `SELECT COALESCE(SUM(tickets_booked), 0) AS sold
            FROM bookings
            WHERE event_id = $1 AND status = 'confirmed'`,
            [id]
        );

        const available = payload.total_seats - Number(sold.rows[0].sold);

        if(available < 0){
            throw new AppError(400, "Total seats cannot be less than tickets sold");
        }

        values.push(available);
        setQuery.push(`available_seats = $${values.length}`);
    }

    // update event
    values.push(id);

    const result = await pool.query(
        `UPDATE events SET ${setQuery.join(", ")}, updated_at = NOW()
        WHERE id = $${values.length} RETURNING *`, values
    );

    return result.rows[0];
};

const deleteEventDB = async (id: number, organizerId: number) => {
    if(!Number.isInteger(id) || id <= 0){
        throw new AppError(400, "Invalid event ID");
    }

    const event = await pool.query(
        `SELECT * FROM events WHERE id = $1`,
        [id]
    );

    if(!event.rows.length){
        throw new AppError(404, "Event not found");
    }

    if(event.rows[0].organizer_id !== organizerId){
        throw new AppError(403, "You are not the owner");
    }

    const booking = await pool.query(
        `SELECT id FROM bookings
        WHERE event_id = $1 AND status = 'confirmed'
        LIMIT 1`,
        [id]
    );

    if(booking.rows.length){
        throw new AppError(400, "Cannot delete event with confirmed bookings");
    }

    await pool.query(`DELETE FROM events WHERE id = $1`, [id]);
};

export const eventService = {
    createEventDB,
    getAllEventDB,
    getSingleEventDB,
    updateEventDB,
    deleteEventDB,
}