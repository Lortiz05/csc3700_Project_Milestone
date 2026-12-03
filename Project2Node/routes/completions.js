const router            = require('express').Router()
const pool              = require('../util/database')
const { getCoursesWithPrereqs, replaceCompletions } = require('../util/courseData')
const authenticateToken = require('../util/authenticateToken')

router.get('/completions', authenticateToken, async (req, res) => {
    const userId = req.user.id
    try {
        const [rows] = await pool.query(
            'SELECT course_id FROM completions WHERE user_id = ?', [userId]
        )
        res.json(rows.map(r => r.course_id))
    } catch (err) {
        res.status(500).json({ error: err.message })
    }
})

router.put('/completions', authenticateToken, async (req, res) => {
    const userId    = req.user.id
    const courseIds = req.body
    // ... rest of route uses userId instead of USER_ID
})