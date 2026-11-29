import { pool } from "../../config/db.js";
import { AppError } from "../../utils/AppError.js";
import type { ICreateEvent } from "./event.interface.js";


const createEventDB = async(payload: ICreateEvent, organizerId: number)=>{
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

export const eventService = {
    createEventDB,
    getAllEventDB,
    getSingleEventDB,
}