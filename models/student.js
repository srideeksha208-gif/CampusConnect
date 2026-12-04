
const mongoose = require('mongoose');

const studentSchema = mongoose.Schema({
    name: String,
    studentId: {type:String,unique:true},
    email: String,
    course: String
});

module.exports = mongoose.model('students',studentSchema);
