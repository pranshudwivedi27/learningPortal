const mongoose = require("mongoose");
require("dotenv").config();

let connectionPromise;

exports.connect = () => {
    if (mongoose.connection.readyState === 1) {
        return Promise.resolve(mongoose.connection);
    }

    if (!connectionPromise) {
        connectionPromise = mongoose.connect(process.env.MONGODB_URL)
            .then(() => {
                console.log("DB Connected Successfully");
                return mongoose.connection;
            })
            .catch((error) => {
                console.error("DB Connection Failed", error);
                throw error;
            })
            .finally(() => {
                connectionPromise = null;
            });
    }

    return connectionPromise;
};