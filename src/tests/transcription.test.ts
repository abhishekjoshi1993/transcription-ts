import request from 'supertest';
import app from '../app';
import { MongoMemoryServer } from 'mongodb-memory-server';
import mongoose from 'mongoose';

let mongo: MongoMemoryServer;

beforeAll(async () => {
  mongo = await MongoMemoryServer.create();
  await mongoose.connect(mongo.getUri());
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo.stop();
});

it('POST /api/transcription should create and return id', async () => {
  const res = await request(app).post('/api/transcription').send({ audioUrl: 'https://example.com/s1.mp3' });
  expect(res.status).toBe(201);
  expect(res.body.id).toBeTruthy();
});

it('GET /api/transcriptions should return recent array', async () => {
  const res = await request(app).get('/api/transcriptions');
  expect(res.status).toBe(200);
  expect(Array.isArray(res.body.data)).toBe(true);
});