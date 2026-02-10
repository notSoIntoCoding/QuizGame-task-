const express = require('express');
const router = express.Router();
const prepGame = require('../controllers/prepareQuiz');
const submitAns = require('../controllers/ansSubmit');

router.get('/start/:sessionId', prepGame);
router.post('/answers', submitAns)

module.exports = router;