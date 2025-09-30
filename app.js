import express from 'express';
import dotenv from 'dotenv';
import rootRouter from './routes/root.js';
import apiRouter from './routes/api.js';
import mongoose from 'mongoose';

dotenv.config();

const app = express();

app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .catch((err) => console.error('MongoDB connection error:', err));

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'Connection error:'));
db.once('open', () => {
    console.log('Connected to MongoDB');
});

app.use('/', rootRouter);
app.use('/api', apiRouter);
app.use('/messages', (await import('./routes/messages.js')).default);
app.use('/users', (await import('./routes/users.js')).default);

// Start the server


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

