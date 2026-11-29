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

export const eventService = {
    createEventDB,
    getAllEventDB,
}