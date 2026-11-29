/* eslint-disable prettier/prettier */
import { Body, Controller, Post } from '@nestjs/common';
import { AiService } from './ai.service';
import { requestDTO } from '../models/requestDTO';




@Controller()
export class AiController {
  constructor(private readonly appService: AiService) {}


  @Post('/sendPromptToAI')
  async getAIResponse(@Body() requestDTO:requestDTO): Promise<any> {
    return await this.appService.sendPromtToAI(requestDTO.prompt);
  }
}
