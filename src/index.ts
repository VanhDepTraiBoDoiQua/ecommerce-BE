import express, {Application, Request, Response} from 'express';
import path from 'path';
import cookieParser from "cookie-parser";
import logger from "morgan";

const app: Application = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use(cookieParser());

const __dirname = path.dirname(new URL(import.meta.url).pathname);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req: Request, res: Response) => {
    res.send('Hello, TypeScript with Express!');
});

export default app;
