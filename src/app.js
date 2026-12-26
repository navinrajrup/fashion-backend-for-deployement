const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.route');

const app = express();

const allowedOrigins = [
    'http://localhost:4200',
    'http://localhost:8100',
    'https://localhost',
    'http://localhost',
    'capacitor://localhost',
    'ionic://localhost'
];

const corsOptions = {
    origin: (origin, callback) => {
        // Allow requests without Origin (e.g. server-to-server)
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        console.log('Blocked CORS Origin:', origin);
        return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: [
        'Content-Type',
        'Authorization',
        'Accept'
    ],
    credentials: true
};

// CORS middleware must come before routes
app.use(cors(corsOptions));

// Handle preflight requests
app.options(/.*/, cors(corsOptions));

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Cool Fashion API is running'
    });
});

app.use('/api/auth', authRoutes);

module.exports = app;