
const mongoose = require('mongoose');
const event = require("../models/event.js");
const student = require("../models/student.js");
const registration = require("../models/registration.js");

let db = {

    async connect() {
        try {
            await mongoose.connect('mongodb://127.0.0.1:27017/campusConnectDB');
            return "Connected to Mongo DB";
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error connecting to Mongo DB");
        }
    },

    // Add a new campus event
    async addEvent(name, description, category, location, startDate, startTime, endDate, endTime) {
        try {
            await event.create({
                name: name,
                description: description,
                category: category,
                location: location,
                start: {
                    date: startDate,
                    time: startTime
                },
                end: {
                    date: endDate,
                    time: endTime
                }
            });
            return `Event name: ${name} has been added`;
        }
        catch(e) {
            console.log(e.message);
            throw new Error(`Event name: ${name} was not added.`);
        }
    },

    async getAllEvents() {
        try {
            let results = await event.find();
            return results;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving events");
        }
    },

    // Search events using conditions such as category
    async getEvents(conditions) {
        try {
            let results = await event.find(conditions);
            return results;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving events");
        }
    },

    async getEventById(id) {
        try {
            let result = await event.findById(id);
            return result;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving event");
        }
    },

    async updateEventById(id, updates) {
        try {
            let result = await event.findByIdAndUpdate(id, updates);
            if (!result) return "Unable to find record to update.";
            else return "Record is updated!";
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error updating event");
        }
    },

    async deleteEventById(id) {
        try {
            let result = await event.findByIdAndDelete(id);
            if (!result) return "Unable to find a record to delete.";
            else return "Record is deleted!";
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error deleting event");
        }
    },

    // Add a student record for campus event registration
    async addStudent(name, studentId, email, course) {
        try {
            await student.create({
                name: name,
                studentId: studentId,
                email: email,
                course: course
            });
            return `Student: ${name} has been added`;
        }
        catch(e) {
            console.log(e.message);
            throw new Error(`Student: ${name} was not added.`);
        }
    },

    // Register an existing student for an existing event
    async registerStudent(studentId, eventId, registrationDate, status) {
        try {
            // Check whether the student exists in MongoDB
            let studentRecord = await student.findById(studentId);

            // Check whether the event exists in MongoDB
            let eventRecord = await event.findById(eventId);

            // Do not register if the student or event cannot be found
            if (!studentRecord || !eventRecord) {
                throw new Error("Student or event not found");
            }

            // Create a registration linking the student and event
            await registration.create({
                student: studentId,
                event: eventId,
                registrationDate: registrationDate,
                status: status
            });

            return "Student has been registered for the event";
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error registering student for event");
        }
    },

    // Retrieve registrations together with student and event information
    async getAllRegistrations() {
        try {
            let results = await registration.find()
                .populate('student', ['name', 'studentId'])
                .populate('event', ['name', 'category']);

            return results;
        }
        catch(e) {
            console.log(e.message);
            throw new Error("Error retrieving registrations");
        }
    }

};

module.exports = db;
