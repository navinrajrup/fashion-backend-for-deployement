
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.route');

const app = express();

// Allowed frontend origins
const allowedOrigins = [
    'http://localhost:4200',
    'http://127.0.0.1:4200',
    'http://192.168.31.178:8100',

    // Capacitor Android / iOS
    'http://localhost',
    'https://localhost'
];

// CORS configuration
const corsOptions = {
    origin: (origin, callback) => {

        // Allow requests without Origin
        if (!origin) {
            return callback(null, true);
        }

        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        console.log('Blocked CORS Origin:', origin);

        return callback(
            new Error(`CORS Error: Origin ${origin} not allowed`)
        );
    },

    credentials: true,

    methods: [
        'GET',
        'POST',
        'PUT',
        'PATCH',
        'DELETE',
        'OPTIONS'
    ],

    allowedHeaders: [
        'Content-Type',
        'Authorization'
    ]
};

// Middleware
app.use(cors(corsOptions));

// Handle preflight requests
app.options(/.*/, cors(corsOptions));

// Parse JSON
app.use(express.json());

// Home route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Cool Fashion API is running'
    });
});

// Auth routes
app.use('/api/auth', authRoutes);

// Export app
module.exports = app;
