/* eslint-disable prettier/prettier */
import { Controller, Get } from '@nestjs/common';
import { TwitchService } from './twitch.service';


@Controller()
export class TwitchController {
  constructor(private readonly appService: TwitchService) {}


  @Get('/sendPromptToAI')
  async getAIResponse(): Promise<any> {
    return await this.appService.sendPromtToAI("what are we coding today?");
  }
}
