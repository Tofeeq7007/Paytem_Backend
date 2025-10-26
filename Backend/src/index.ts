import express from 'express';
import { PORT } from './config';
import { connectDB } from './db';
import { mainRouter } from './routes';

declare global {
    namespace Express{
        export interface Request{
            userId?:string;
        }
    }
}
const app  = express();
app.use(express.json());

connectDB();

app.use('/api/v1', mainRouter);
app.get('/', (req, res) => {
    return res.send('Hello World');
})

app.listen(PORT,()=>console.log("Server is running"));