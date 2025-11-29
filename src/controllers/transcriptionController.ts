import { Request, Response } from 'express';
import { Transcription } from '../models/Transcription';
import { downloadAudio } from '../services/storageService';
import { azureTranscribe } from '../services/azureService';

export async function createTranscription(req: Request, res: Response) {
  try {
    const { audioUrl } = req.body;
    if (!audioUrl) return res.status(400).json({ error: 'audioUrl is required' });

    await downloadAudio(audioUrl);
    const transcription = `transcribed text for ${audioUrl}`;
    const doc = await Transcription.create({ audioUrl, transcription, source: 'mock' });
    return res.status(201).json({ id: doc._id });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}

export async function createAzureTranscription(req: Request, res: Response) {
  try {
    const { audioUrl } = req.body;
    if (!audioUrl) return res.status(400).json({ error: 'audioUrl is required' });

    const transcription = await azureTranscribe(audioUrl);
    const doc = await Transcription.create({ audioUrl, transcription, source: 'azure' });
    return res.status(201).json({ id: doc._id });
  } catch (err: any) {
    console.error('Azure error', err);
    return res.status(500).json({ error: 'Azure transcription failed', details: err.message });
  }
}

export async function getRecentTranscriptions(req: Request, res: Response) {
  try {
    const thirtyDaysAgo = new Date(Date.now() - 1000 * 60 * 60 * 24 * 30);
    const docs = await Transcription.find({ createdAt: { $gte: thirtyDaysAgo } }).sort({ createdAt: -1 }).lean();
    return res.json({ count: docs.length, data: docs });
  } catch (err: any) {
    console.error(err);
    return res.status(500).json({ error: 'Server error' });
  }
}