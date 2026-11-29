import express,{
    type Application,
    type Request,
    type Response 
    } from 'express';
import { authRoute } from "./modules/auth/auth.route.js";
import errorMiddleware from './middleware/error.middleware.js';


const app: Application = express();


app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send("I'm a Full Stack Developer!");
});

app.use("/api/v1/auth", authRoute);

// Error Middleware
app.use(errorMiddleware);

export default app;