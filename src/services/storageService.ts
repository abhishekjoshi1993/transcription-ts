import axios from 'axios';

/**
 * Mock download with retry.
 * To make real, uncomment axios request and remove mock behavior.
 */
export async function downloadAudio(url: string, retries = 2): Promise<Buffer> {
  try {
    // Mock failure for urls containing 'fail-download' to exercise retry in tests
    if (url.includes('fail-download')) {
      throw new Error('Simulated download failure');
    }

    // Real download (commented):
    // const resp = await axios.get(url, { responseType: 'arraybuffer', timeout: 10000 });
    // return Buffer.from(resp.data);

    return Buffer.from(`audio-bytes-of-${url}`);
  } catch (err) {
    if (retries > 0) {
      return downloadAudio(url, retries - 1);
    }
    throw err;
  }
}