/* eslint-disable prettier/prettier */
import { Body, Controller, Post } from '@nestjs/common';
import { TtsService } from './tts.service';
import { requestDTO } from 'src/models/requestDTO';



@Controller()
export class TtsController {
  constructor(private readonly ttsService: TtsService) {}


  @Post('/sendAudio')
  async getAIResponse(@Body() requestDTO:requestDTO): Promise<any> {
    return await this.ttsService.translateTextToAudio(requestDTO.prompt);
  }
}
