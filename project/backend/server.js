import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import ConnectDB from './cofig/db.js';
import adminRouter from './routes/adminRoutes.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
// Use raw parser then normalize body so endpoints accept JSON, urlencoded or plain text payloads
app.use(morgan('dev'));
app.use(express.raw({ type: '*/*', limit: '1mb' }));

// Normalize raw body into req.body
app.use((req, res, next) => {
  try {
    const contentType = req.headers['content-type'] || '';
    const buf = req.body;
    if (!buf || (Buffer.isBuffer(buf) && buf.length === 0)) {
      req.body = {};
      return next();
    }
    const text = Buffer.isBuffer(buf) ? buf.toString('utf8').trim() : String(buf).trim();
    if (!text) {
      req.body = {};
      return next();
    }

    // If content-type is json or text looks like json, parse
    if (contentType.includes('application/json') || (text.startsWith('{') || text.startsWith('['))) {
      req.body = JSON.parse(text);
      return next();
    }

    // urlencoded form
    if (contentType.includes('application/x-www-form-urlencoded') || text.includes('=')) {
      const params = new URLSearchParams(text);
      const obj = {};
      for (const [k, v] of params.entries()) obj[k] = v;
      req.body = obj;
      return next();
    }

    // fallback - plain text
    req.body = text;
    return next();
  } catch (err) {
    return res.status(400).json({ message: 'Invalid JSON payload' });
  }
});

app.use('/admin', adminRouter);

app.get('/', (req, res) => {
  res.send('Backend is running');
});

const startServer = async () => {
  await ConnectDB();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer();
