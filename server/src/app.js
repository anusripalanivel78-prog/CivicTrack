import express from 'express'
import mongoose from 'mongoose'
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js'
import issueRoutes from './routes/issueRoutes.js'

const app = express()

app.use(express.json())

app.get('/api/health', (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1

  res.status(databaseConnected ? 200 : 503).json({
    status: databaseConnected ? 'ok' : 'unavailable',
    database: databaseConnected ? 'connected' : 'disconnected',
  })
})

app.use('/api/issues', issueRoutes)
app.use(notFoundHandler)
app.use(errorHandler)

export default app
