/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class TwitchService {

  async sendPromtToAI(prompt: string): Promise<any> {

const openai = new OpenAI({
  apiKey: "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",
});

const response = openai.responses.create({
  model: "gpt-5-nano",
  input: prompt,
  store: true,
});

await response.then((result) => {
  console.log(result.output_text)
  return result.output_text;

  }
);

  }
}
