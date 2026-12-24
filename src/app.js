
// const express = require('express');
// const cors = require('cors');

// const authRoutes = require('./routes/auth.route');

// const app = express();

// app.use(cors({
//     origin: true,
//     credentials: true,
//     methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
// }));
// app.use(express.json());

// app.get('/', (req, res) => {
//     res.json({
//         success: true,
//         message: 'Cool Fashion API is running'
//     });
// });

// app.use('/api/auth', authRoutes);

// // Important
// module.exports = app;

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.route');

const app = express();

const allowedOrigins = [
    'http://localhost',
    'https://localhost',
    'capacitor://localhost',
    'http://localhost:8100',
    'http://localhost:4200'
];

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests without origin and known Ionic origins
        if (!origin || allowedOrigins.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'HEAD', 'PUT', 'PATCH', 'POST', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Accept']
}));

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Cool Fashion API is running'
    });
});

app.use('/api/auth', authRoutes);

module.exports = app;
