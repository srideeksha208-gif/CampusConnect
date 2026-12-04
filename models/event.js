
const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
    name: String,
    description: String,
    category: String,
    location: String,
    start: {
        date: String,
        time: String
    },
    end: {
        date: String,
        time: String
    }
});

module.exports = mongoose.model('events',eventSchema);
