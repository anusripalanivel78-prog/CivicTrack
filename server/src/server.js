import 'dotenv/config'
import app from './app.js'
import { connectToDatabase } from './config/db.js'

const port = Number(process.env.PORT) || 5000

try {
  await connectToDatabase()
  app.listen(port, () => {
    console.log(`CivicTrack API listening on port ${port}`)
  })
} catch (err) {
  console.error('Failed to start CivicTrack API:', err)
  process.exitCode = 1
}
