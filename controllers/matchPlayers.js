const playerQueue = require("../data/playerQueue")
const playerSessions = require("../data/playerSessions")


function genSessId() {
    const genId = "session_" + Math.random().toString(36).substr(2, 9);
    return genId
} 

async function matchPlayers(req, res) {
    const { playerId, level } = req.body;

    if (playerId == undefined || level == undefined) {
        return res.status(400).json({err: "missing id or level"})
    }

    if (!playerQueue[level]) {
        playerQueue[level]= []
    }

    if (playerQueue[level].length > 0) {
        const player2 = playerQueue[level].shift()

        const sessionId = genSessId();

        playerSessions[sessionId] = {
            sessionId, playerId: [player2.playerId, playerId], level
        }
        return res.json({ status: "match", sessionId, player2: player2.playerId })
    }
    else {
        playerQueue[level].push({ playerId, level });
    }
    return res.json({ status:"waiting"})
}

module.exports = matchPlayers