import express,{
    type Application,
    type Request,
    type Response 
    } from 'express';
import { authRoute } from "./modules/auth/auth.route.js";


const app: Application = express();


app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send("I'm a Full Stack Developer!");
});

app.use("/api/v1/auth", authRoute);

export default app;