import {Pool} from 'pg';
import { PostgresUrl } from './config';

const poolClient = new Pool({
  connectionString : PostgresUrl,
});
poolClient.on('connect' ,async()=>{
  await poolClient.query(`SET TIMEZONE TO 'UTC'`);
})
export default poolClient;

