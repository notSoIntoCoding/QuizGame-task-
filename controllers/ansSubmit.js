const playerSessions = require("../data/playerSessions")

async function submitAns(req,res) {
    const { sessionId, playerId, questionId, answer, timeTaken } = req.body
    
    const session = playerSessions[sessionId]

    if (!session.answers[playerId]) {
        session.answers[playerId] = []
    }

    const alreadyAnswered = session.answer[playerId].find(
        a => a.questionsId === questionId
    )

    if (alreadyAnswered) {
        return res.status(400).json({error: 'Already answered'})
    }

    session.answer[playerId].push({
        questionId,
        answer,
        timeTaken
    })

    res.json({status: 'Saved'})
};

module.exports = submitAns