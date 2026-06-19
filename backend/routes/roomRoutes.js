const express = require('express')
const router = express.Router()
const prisma = require('../lib/prisma')
const { protect } = require('../middleware/authMiddleware')

// Өрөө үүсгэх
router.post('/', protect, async (req, res) => {
  try {
    const room = await prisma.room.create({
      data: { name: req.body.name }
    })
    res.status(201).json(room)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Бүх өрөө авах
router.get('/', protect, async (req, res) => {
  try {
    const rooms = await prisma.room.findMany()
    res.json(rooms)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// Өрөөний мессежүүд авах
router.get('/:id/messages', protect, async (req, res) => {
  try {
    const messages = await prisma.message.findMany({
      where: { roomId: parseInt(req.params.id) },
      include: { user: { select: { name: true } } },
      orderBy: { createdAt: 'asc' }
    })
    res.json(messages)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

module.exports = router