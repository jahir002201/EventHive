import type { Request, Response } from "express";
import { bookingService } from "./booking.service.js";


const createBooking = async (req: Request, res: Response)=>{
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

const getAllBookings = async (req: Request, res: Response)=>{
    try {
        const result = await bookingService.getAllBookingsDB(req.user!.id);

        res.status(200).json({
            success: true,
            message: "Bookings retrieved successfully",
            data: result,
        });
    } catch (error: any) {
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

const cancelBooking = async (req: Request, res: Response)=>{
    try {
        const result = await bookingService.cancelBookingDB(Number(req.params.id), req.user!.id);

        res.status(200).json({
            success: true,
            message: "Booking cancelled successfully",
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
    getAllBookings,
    cancelBooking,
};