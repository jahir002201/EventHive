import { Router } from "express";
import { bookingController } from "./booking.controller.js";
import auth from "../../middleware/auth.middleware.js";
import { USER_ROLE } from "../../types/index.js";


const router = Router();

router.post("/",auth(USER_ROLE.attendee,USER_ROLE.organizer),bookingController.createBooking);
router.get("/",auth(USER_ROLE.attendee,USER_ROLE.organizer),bookingController.getAllBookings);

export const bookingRouter = router;