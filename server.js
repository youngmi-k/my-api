import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/hello', (req, res) => {
  console.log('✅ 백엔드: GET 요청 받았음! 정상 처리 중...');
  res.json({ message: '안녕! 나는 백엔드야' });
});

app.patch('/api/hello', (req, res) => {
  console.log('✅ 백엔드: PATCH 요청 받음!', req.body);
  res.json({ message: '수정 완료!', received: req.body });
});

app.listen(8081, () => {
  console.log('🚀 백엔드 서버 실행: http://localhost:8081');
});
