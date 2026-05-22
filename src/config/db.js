const mongoose = require('mongoose');
const log = require('../utils/logger');

const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.DB_URL);
        // console.log("f")
        // const db = mongoose.connection;
        // db.once('open', () => console.log('Successfully connected to MongoDB'));
        // db.on('error', (e) => console.log(e));

        // or we can write as ---->
        mongoose.connection.once('open', () => {
            console.log('Successfully connected to MongoDB');
        });

        mongoose.connection.on('error', (err) => {
            console.log(err);
        });
        console.log("connected")
    }
    catch (error) {
        log.info(error);
        process.exit(1);

    }
}

module.exports = dbConnection;

