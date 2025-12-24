import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { createLiveKitToken } from './livekit.js'

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())

// Health check
app.get('/', (req, res) => {
    res.send('LiveKit Backend Running 🚀')
})

/**
 * Generate LiveKit token
 * body:
 * {
 *   roomName: "match-001",
 *   identity: "cam-1",
 *   role: "camera" | "admin"
 * }
 */
app.post('/livekit/token', async (req, res) => {
    try {
        const { roomName, identity, role } = req.body


        console.log(req.body)

        if (!roomName || !identity || !role) {
            return res.status(400).json({
                error: 'roomName, identity, role are required',
            })
        }

        const token = await createLiveKitToken({
            roomName,
            identity,
            role,
        })

        console.log(token)

        res.json({
            token,
            wsUrl: process.env.LIVEKIT_URL,
        })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Token generation failed' })
    }
})

const PORT = process.env.PORT || 5005
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`)
})
