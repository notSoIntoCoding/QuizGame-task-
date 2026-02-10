const express = require('express');
const app = express()
const matchPlayers = require('./routes/matchingPlayer')
const prepGame = require('./routes/prepQuiz')

app.use(express.json());

app.use('/matchmaking', matchPlayers)
app.use('/quiz', prepGame)

app.listen(8000, () => {
    console.log("Listening on port 8000")
})