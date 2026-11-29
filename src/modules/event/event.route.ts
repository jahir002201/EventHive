import { Router } from "express";
import { eventController } from "./event.controller.js";
import auth from "../../middleware/auth.middleware.js";
import { USER_ROLE } from "../../types/index.js";



const router = Router();

router.post("/", auth(USER_ROLE.organizer), eventController.createEvent);
router.get("/", eventController.getAllEvents);
router.get("/:id", eventController.getSingleEvent);

export const eventRouter = router;