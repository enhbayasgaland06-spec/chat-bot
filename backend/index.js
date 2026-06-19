const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
require('dotenv').config()

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: "*" }
})

app.use(cors())
app.use(express.json())

const authRoutes = require('./routes/authRoutes')
const roomRoutes = require('./routes/roomRoutes')

app.use('/auth', authRoutes)
app.use('/rooms', roomRoutes)

// Socket.io
io.on('connection', (socket) => {
  console.log('Хэрэглэгч холбогдлоо:', socket.id)

  // Өрөөнд нэвтрэх
  socket.on('join_room', (roomId) => {
    socket.join(roomId)
    console.log(`${socket.id} → Room ${roomId}`)
  })

  // Мессеж илгээх
  socket.on('send_message', (data) => {
    io.to(data.roomId).emit('receive_message', data)
  })

  socket.on('disconnect', () => {
    console.log('Хэрэглэгч саллаа:', socket.id)
  })
})

server.listen(process.env.PORT || 5000, () => {
  console.log('Server: http://localhost:5000 🚀')
})