require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// ROUTES FIRST
app.use('/api/v1/auth', require('./routes/authRoutes'));

app.get('/', (req, res) => {
  res.send("API Running...");
});

// DB CONNECT
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const authMiddleware = require('./middleware/authMiddleware');

app.get('/protected', authMiddleware, (req, res) => {
  res.json({
    message: "You accessed protected route",
    user: req.user
  });
});

app.use('/api/v1/tasks', require('./routes/taskRoutes'));


module.exports = app;