import dotenv from 'dotenv';
import { downloadAudio } from './storageService';
dotenv.config();

const AZURE_KEY = process.env.AZURE_SPEECH_KEY;
const AZURE_REGION = process.env.AZURE_SPEECH_REGION;

/**
 * Stubbed Azure transcription: if keys are set, user may implement SDK call here.
 * For now returns a mocked string.
 */
export async function azureTranscribe(audioUrl: string): Promise<string> {
  // mock download
  await downloadAudio(audioUrl);

  if (!AZURE_KEY || !AZURE_REGION) {
    return `azure: mocked transcription for ${audioUrl}`;
  }

  // Real implementation would use microsoft-cognitiveservices-speech-sdk
  return `azure: transcribed text for ${audioUrl}`;
}