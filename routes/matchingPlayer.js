const express = require('express');
const matchPlayers = require('../controllers/matchPlayers');
const router = express.Router();

router.post('/', matchPlayers)

module.exports = router