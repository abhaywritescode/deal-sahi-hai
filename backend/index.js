const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
require("dotenv").config();
const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use('/register', require('./routes/register'));
app.use('/login', require('./routes/login'));
app.use('/logout', require('./routes/logout'));
app.use('/auth-status', require('./routes/auth-status'));
app.use('/account', require('./routes/account'));
app.use('/dashboard', require('./routes/dashboard'));

app.listen(port, () => {
    console.log(`App is listening on ${port}.`);
})