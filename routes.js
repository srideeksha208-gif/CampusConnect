
const router = require('express').Router();

router.get('/', function(req,res) {
    res.send("Welcome to CampusConnect");
});

module.exports = router;
