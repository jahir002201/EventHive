import type {Request, Response} from 'express';
import { eventService } from './event.service.js';


const createEvent = async(req: Request, res:Response)=>{
    try{
        const result = await eventService.createEventDB(req.body, req.user?.id);
        
        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result,
        });
    }catch(error: any){
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

const getAllEvents = async(req: Request, res: Response)=>{
    const result = await eventService.getAllEventDB(req.query.search as string);

    res.status(200).json({
        success: true,
        message: "Events retrieved successfully",
        data: result,
    });
};

const getSingleEvent = async(req: Request, res: Response)=>{
    try{
        const result = await eventService.getSingleEventDB(Number(req.params.id));
        
        res.status(200).json({
            success: true,
            message: "Event retrieved successfully",
            data: result,
        });
    }catch(error: any){
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

const updateEvent = async(req: Request, res: Response)=>{
    try{
        const result = await eventService.updateEventDB(Number(req.params.id), req.user?.id, req.body);
        
        res.status(200).json({
            success: true,
            message: "Event updated successfully",
            data: result,
        });
    }catch(error: any){
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

const deleteEvent = async(req: Request, res: Response)=>{
    try{
        const result = await eventService.deleteEventDB(Number(req.params.id), req.user?.id);
        
        res.status(200).json({
            success: true,
            message: "Event deleted successfully",
            data: null,
        });
    }catch(error: any){
        res.status(error.statusCode).json({
            success: false,
            message: error.message,
        });
    }
};

export const eventController = {
    createEvent,
    getAllEvents,
    getSingleEvent,
    updateEvent,
    deleteEvent,
};