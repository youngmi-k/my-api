import dotenv from 'dotenv';
import express from 'express';
import connectDB from './db.js';
import cors from 'cors';
import Todo from './models/Todo.js';

dotenv.config(); // .env 파일 로드 (맨 먼저!)

const app = express();
app.use(cors());
app.use(express.json());

// DB 연결
await connectDB();

app.get('/todos', async (req, res) => {
  try {
    const { completed } = req.query;

    if (completed === undefined) {
      const todos = await Todo.find();
      res.json(todos);
      return;
    }

    const completedBool = completed === 'true';
    const filtered = await Todo.find({ completed: completedBool });
    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log('서버 실행 중!');
});
