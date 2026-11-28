import { Pool } from 'pg';
import config from './env.js';

 export const pool = new Pool({
    connectionString: config.DATABASE_URL,
});


// All Tables
export const initDB= async() =>{
    try{
        // Users Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
                id SERIAL PRIMARY KEY,
                name VARCHAR(225) NOT NULL,
                email VARCHAR(225) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(100) NOT NULL DEFAULT 'attendee',
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW() 
            );
        `);

        // Events Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS events(
                id SERIAL PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT NOT NULL,
                category VARCHAR(100) NOT NULL,
                date TIMESTAMP NOT NULL,
                location VARCHAR(255) NOT NULL,
                total_seats INTEGER NOT NULL,
                available_seats INTEGER NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                organizer_id INTEGER NOT NULL REFERENCES users(id),
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW() 
            );
        `);

        // Bookings Table
        await pool.query(`
            CREATE TABLE IF NOT EXISTS bookings(
                id SERIAL PRIMARY KEY,
                event_id INTEGER NOT NULL REFERENCES events(id) ON DELETE CASCADE,
                attendee_id INTEGER NOT NULL REFERENCES users(id),
                tickets_booked INTEGER NOT NULL,
                total_price DECIMAL(10, 2) NOT NULL,
                status VARCHAR(100) NOT NULL DEFAULT 'confirmed',
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW() 
            );
        `);

    // DB connection
    console.log("Database connected successfully!")    
    }catch(error){
        console.log(`Database initialize error: ${error}`);
    }
};