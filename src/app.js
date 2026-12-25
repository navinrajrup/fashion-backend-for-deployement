
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.route');

const app = express();

const corsOptions = {
    origin: true,
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
    optionsSuccessStatus: 204,
};

// Reply to Android WebView/browser preflight requests before route handling.
app.options(/.*/, cors(corsOptions));
app.use(cors(corsOptions));
app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Cool Fashion API is running'
    });
});

app.use('/api/auth', authRoutes);

// Important
module.exports = app;
