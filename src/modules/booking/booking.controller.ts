import type { Request, Response } from "express";
import { bookingService } from "./booking.service.js";


const createBooking = async (req: Request, res: Response) => {
    try {
        const result = await bookingService.createBookingDB(req.body, req.user!.id);

        res.status(201).json({
            success: true,
            message: "Tickets booked successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

export const bookingController = {
    createBooking,
};