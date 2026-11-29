/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AiController } from './ai/ai.controller';
import { AiService } from './ai/ai.service';
import { TtsController } from './tts/tts.controller';
import { TtsService } from './tts/tts.service';
import { TwitchController } from './twitch/twitch.controller';
import { TwitchService } from './twitch/twitch.service';
import { ConfigModule } from '@nestjs/config';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  })],
  controllers: [AiController,TtsController,TwitchController],
  providers: [AiService,TtsService,TwitchService],
})
export class AppModule {}
