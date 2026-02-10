const playerSessions = require('../data/playerSessions')
const questionsdb = require('../data/questions');

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5)
}

async function prepGame(req, res) {
    const { sessionId } = req.params;

    const session = playerSessions[sessionId]

    if (!sessionId) {
        return res.json({ err: "sesion invalid or not found" })
    }

    if (session.questions) {
        return req.json({
            sessionId,
            questions: session.questions.map(q => ({
                id: q.id,
                question: q.question,
                options: q.options
            }))
        });
    }

    const levelQuestions = questionsdb.filter(q => q.level === session.level);

    if (levelQuestions.length < 1) {
        return res.status(400).json({ err: "not enough questions for this level" })
    }

    const selected = shuffle(levelQuestions).slice(0, 10);

    session.questions = selected;
    session.answer = {}

    res.json({
        sessionId,
        questions: selected.map(q => ({
            id: q.id,
            question: q.question,
            options: q.options
            
        }))
    });
}

module.exports = prepGame
