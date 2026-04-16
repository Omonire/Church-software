import express, { Request, Response } from 'express';
import cors from 'cors';
import { config } from './config';
import routes from './routes';

const app = express();
const port = config.port;

app.use(cors());
app.use(express.json());

app.use('/api', routes);

app.get('/', (req: Request, res: Response) => {
  res.send('Triumscribe AI Backend is running!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
