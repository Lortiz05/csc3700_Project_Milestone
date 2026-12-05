const express = require('express')
const router = express.Router()
const pool = require('../util/database')

const {
    getCoursesWithPrereqs,
    replaceCompletions
} = require('../util/courseData')

const USER_ID = 1
// GET the completed course IDs
router.get('/completions', async (req,res)=>{
    try{
        const [rows] = await pool.query(
            'SELECT course_id FROM completions WHERE user_id = ?',
            [USER_ID]
        )
        const completed = rows.map(row => row.course_id)
        res.json(completed)
    }
    catch(err){
        res.status(500).json({error: err.message})
    }
})

router.put('/completions', async (req, res) => {
    try {
        const completed = req.body
        //Just to be sure we get an array from req.body
        if (!Array.isArray(completed)){
            return res.status(400).json({error:'Completed courses must be an array'})
        }

        const courses = await getCoursesWithPrereqs(pool)
        const isValidCompletionSet = (courses, completed)=>{
            return completed.every(id=>{
                const course = courses.find(c=> c.id === id)
                return course && course.prerequisites.every(p => completed.includes(p))
            })
        }
        const valid = isValidCompletionSet(courses, completed)
        if (!valid){
            return res.status(400).json({
                error: 'Cannot complete a course without completing its prerequisites'
            })
        }

        await replaceCompletions(pool, USER_ID, completed)
        res.json(completed)
    } catch (err) {
        res.status(500).json({error: err.message})
    }
})
module.exports = router