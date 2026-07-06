import path from 'path'
import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import morgan from 'morgan'
import { notFound, errorHandler } from './server/middleware/errorMiddleware.js'
import connectDB from './server/config/db.js'

import authRoutes from './server/routes/auth.js'
import expenseRoutes from './server/routes/expense.js'
import contactRoutes from './server/routes/contact.js'

dotenv.config()

connectDB()

const app = express()

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'))
}

app.use(express.json())
app.get('/test', (req, res) => {
  res.json({ message: 'Test route works' });
});
app.use(cors({
  origin: 'http://localhost:5173'
}))

const __dirname = path.resolve()

app.use('/api/auth', authRoutes)
app.use('/api/expense', expenseRoutes)
app.use('/api/contact', contactRoutes)

let buildLocation = 'client/build'

if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '/client/dist')))

  app.get('*', (req, res) =>
    res.sendFile(path.resolve(__dirname, 'client', 'dist', 'index.html'))
  )
} else {
  app.get('/', (req, res) => {
    res.send('API is running....')
  })
}

app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 5000

app.listen(
  PORT,
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`
  )
)

export default app