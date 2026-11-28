import express from 'express';
import dotenv from 'dotenv';


const port = process.env.PORT || 5000;

const app = express();

app.get('/', (req, res) => {
    res.send("I'm a Full Stack Developer!");
});

app.listen(port, () =>{
    console.log(`Server is running on port http://localhost:${port}`);
})