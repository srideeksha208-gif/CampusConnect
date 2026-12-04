
const mongoose = require('mongoose');

const registrationSchema = mongoose.Schema({
    student: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'students'
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'events'
    },
    registrationDate: String,
    status: String
});

module.exports = mongoose.model('registrations',registrationSchema);
