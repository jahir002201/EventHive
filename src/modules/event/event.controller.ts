import type {Request, Response} from 'express';
import { eventService } from './event.service.js';


const createEvent = async(req: Request, res:Response)=>{
    const result = await eventService.createEventDB(req.body, req.user?.id);

    res.status(201).json({
        success: true,
        message: "Event created successfully!",
        data: result,
    });
    
};

const getAllEvents = async(req: Request, res: Response)=>{
    const result = await eventService.getAllEventDB(req.query.search as string);

    res.status(200).json({
        success: true,
        message: "Events retrieved successfully",
        data: result,
    });
};

export const eventController = {
    createEvent,
    getAllEvents,
};