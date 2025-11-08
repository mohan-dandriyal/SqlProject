import express from "express";
import bodyParser from "body-parser";
import cors from 'cors'
import { db} from "./dbConnection.js";
import { routes } from "./route/userRoute.js";

const app = express();
const port = 4000;
app.use(cors())

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended : true}));

app.use(bodyParser.urlencoded());

app.use('/api/v1', routes)



app.listen(port, async () => {
    console.log(`🚀 Server running on port ${port}`);
    await db(); // connect before starting
});
