/* eslint-disable prettier/prettier */
import { ElevenLabsClient, play } from '@elevenlabs/elevenlabs-js';
import { Injectable } from '@nestjs/common';


@Injectable()
export class TtsService {

async translateTextToAudio(prompt: string): Promise<any> {

const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVEN_LABS_API_KEY
});

const audio = await elevenlabs.textToSpeech.convert('JBFqnCBsd6RMkjVDRZzb', {
  text: prompt,
  modelId: 'eleven_multilingual_v2',
  outputFormat: 'mp3_44100_128',
});
await play(audio);

return audio;

  }
}
