require('./config');
require('./models');
require('./config/passportConfig');

const express = require('express');
const cors = require('cors');
const passport = require('passport');
const rtsIndex = require('./routes');

const app = express();

// middleware
app.use(express.json());
app.use(cors());
app.use(passport.initialize());
app.use('/api', rtsIndex);
// error handler
app.use((err, req, res, next) => {
    if (err.name === 'ValidationError') {
        let valErrors= [ ];
        Object.keys(err.errors).forEach(key => valErrors.push(err.errors[key].message));
        res.status(422).send({message: valErrors})
    }
});

// start server
app.listen((process.env.PORT || 5000), () => console.log(`Server started at port : ${process.env.PORT}`));