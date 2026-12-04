
const express = require('express');
const router = require('express').Router();

const db = require("./services/dbservice.js");

router.use(express.urlencoded({
    extended: true
}));

db.connect()
.then(function(response){
    console.log(response);
})
.catch(function(error){
    console.log(error.message);
});

// Homepage
router.get('/', function(req,res) {
    res.send("Welcome to CampusConnect");
});

// 1. Add a new campus event
router.post('/api/events', function(req,res) {
    let data = req.body;

    db.addEvent(data.name, data.description, data.category,
        data.location, data.startDate, data.startTime,
        data.endDate, data.endTime)
    .then(function(response){
        res.status(200).json({"message":response});
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// 2. Get all campus events
router.get('/api/events',function(req,res) {
    db.getAllEvents()
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// 3. Search events by category
router.get('/api/events/category/:value',function(req,res) {
    let value = req.params.value;

    // Search for events matching the selected category
    db.getEvents({category:value})
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// 4. Get event details by ID
router.get('/api/events/:id',function(req,res) {
    let id = req.params.id;

    db.getEventById(id)
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// 5. Update event details by ID
router.put('/api/events/:id',function(req,res) {
    let id = req.params.id;
    let data = req.body;

    // Update the name, description, category and location
    db.updateEventById(id,{
        name:data.name,
        description:data.description,
        category:data.category,
        location:data.location
    })
    .then(function(response){
        res.status(200).json({"message":response});
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// 6. Delete an event by ID
router.delete('/api/events/:id',function(req,res) {
    let id = req.params.id;

    db.deleteEventById(id)
    .then(function(response){
        res.status(200).json({"message":response});
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// Add a student to the students collection
// The student must exist before registering for an event
router.post('/api/students',function(req,res) {
    let data = req.body;

    db.addStudent(data.name, data.studentId,
        data.email, data.course)
    .then(function(response){
        res.status(200).json({"message":response});
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// 7. Register a student for a campus event
router.post('/api/registrations',function(req,res) {
    let data = req.body;

    // studentId and eventId are MongoDB document IDs
    // They link the registration to the student and event
    db.registerStudent(data.studentId, data.eventId,
        data.registrationDate, data.status)
    .then(function(response){
        res.status(200).json({"message":response});
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

// View all student registrations
router.get('/api/registrations',function(req,res) {

    // Retrieve registrations with linked student and event details
    db.getAllRegistrations()
    .then(function(response){
        res.status(200).json(response);
    })
    .catch(function(error){
        res.status(500).json({"message":error.message});
    });
});

module.exports = router;
