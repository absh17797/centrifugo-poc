import express from 'express';
import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();
const app = express();
app.use(express.json());

const CENTRIFUGO_API = process.env.CENTRIFUGO_API!;
const CENTRIFUGO_TOKEN = process.env.CENTRIFUGO_TOKEN!;

app.post('/publish', async (req, res) => {
  const { channel, data } = req.body;
console.log(`Received channel: ${channel} , data : ${JSON.stringify(data)}}`)
  try {
    const response = await axios.post(CENTRIFUGO_API, {
      method: 'publish',
      params: { channel, data },
    }, {
      headers: {
        Authorization: `apikey ${CENTRIFUGO_TOKEN}`,
        'Content-Type': 'application/json',
      },
    });

    console.log(`Data successfully published to centrifugo from backend`)
    console.log(`Data received from centrifugo: ${JSON.stringify(response.data)}`)
    res.json(response.data);
  } catch (err) {
    console.log(err)
    res.status(500).json({ error: 'Failed to publish message' });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));
