import express, { response } from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import passwordRoutes from './routes/password.js';

const app = express();
app.use(express.json());
app.use(cors());
app.use("/password", passwordRoutes);

mongoose.connect('mongodb://localhost:27017/passwords');

app.get('/', (req, res) => {
    // res.json({
    //     message: 'Server is up and running',
    //     name: 'My name is faizan'
    // })
    res.send("Server is up and running");
});

app.listen(5000, () =>{
    console.log('Server is running on port 5000');
    console.log('Connected');
})