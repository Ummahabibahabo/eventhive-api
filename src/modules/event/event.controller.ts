import type { Request, Response } from "express";
import { eventService } from "./event.service";

const createEvent = async (req: Request, res: Response) => {

    try {

        const organizerId = (req as any).userId;

        const result = await eventService.eventIntoDb(
            req.body,
            organizerId
        );

        res.status(201).json({
            success: true,
            message: "Event created successfully",
            data: result
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }

};

export const eventController = {
    createEvent
};