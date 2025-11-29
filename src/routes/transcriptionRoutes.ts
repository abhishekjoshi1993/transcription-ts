import { Router } from 'express';
import { createTranscription, getRecentTranscriptions, createAzureTranscription } from '../controllers/transcriptionController';
import Transcription from '../models/Transcription';

const router = Router();

router.post('/transcription', createTranscription);
router.post('/azure-transcription', createAzureTranscription);
router.get('/transcriptions', getRecentTranscriptions);

router.get("/all", async (req, res) => {
    const data = await Transcription.find();
    res.json(data);
  });
  
export default router;