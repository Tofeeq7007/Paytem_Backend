import express from 'express';
import { PORT } from './config';
import { mainRouter } from './routes';
import { initDB } from './models/setup';

declare global {
    namespace Express{
        export interface Request{
            userId?:string;
        }
    }
}
const app  = express();
app.use(express.json());

async function connectToDb(){
    try{
        await initDB();
        console.log("Connected to DB");
    }catch(err){
        throw new Error(`Error connecting to db ${err}`)
    }
}

connectToDb();


app.use('/api/v1', mainRouter);
app.get('/', (req, res) => {
    return res.send('Hello World');
})

app.listen(PORT,()=>console.log("Server is running"));