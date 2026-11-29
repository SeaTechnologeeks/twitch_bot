/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';
import OpenAI from 'openai';

@Injectable()
export class AiService {

  async sendPromtToAI(prompt: string): Promise<any> {

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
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
