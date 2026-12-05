// server.js
// Load .env FIRST -- before anything reads process.env
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const courseRouter = require('./routes/courses')
const completionRouter = require('./routes/completions')

const app = express()



//Middleware
app.use(cors({origin: process.env.CLIENT_ORIGIN}))
app.use(express.json())

//API Routes
// All course routes live under /api -- e.g. /api/courses
app.use('/api', courseRouter)
app.use('/api',completionRouter)

// Any route not matched/unknown above -- JSON 404
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' })
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`requests API running on http://localhost:${PORT}`)
})
