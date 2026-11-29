# Twitch Bot

A NestJS application that combines OpenAI text generation with ElevenLabs text-to-speech for Twitch-oriented workflows. This repository is currently an API prototype: it exposes HTTP endpoints for generating text and spoken audio, but it does not yet connect directly to Twitch chat or EventSub.

## Features

- Send prompts to OpenAI and receive generated text.
- Convert text to MP3 audio using ElevenLabs.
- Play generated audio on the server.
- Demonstrate a predefined Twitch coding prompt.
- Load configuration through environment variables with NestJS ConfigModule.

## How It Works

```mermaid
flowchart LR
    Client[HTTP client] --> API[NestJS API]
    API -->|Custom prompt| OpenAI[OpenAI Responses API]
    API -->|Text| ElevenLabs[ElevenLabs Text-to-Speech]
    ElevenLabs -->|MP3 audio| Playback[Server audio playback]
```

- **AI module** sends custom prompts to `gpt-5-nano`.
- **TTS module** converts text with ElevenLabs' `eleven_multilingual_v2` model and attempts to play the resulting MP3 locally.
- **Twitch module** demonstrates a predefined prompt: `what are we coding today?`

## Prerequisites

- Node.js 18 or newer
- npm
- An OpenAI API key
- An ElevenLabs API key
- A device or environment that supports server-side audio playback

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the project root:

```dotenv
OPENAI_API_KEY=your_openai_api_key
ELEVEN_LABS_API_KEY=your_elevenlabs_api_key
PORT=3000
```

`PORT` is optional and defaults to `3000`.

> **Security:** Never commit API keys to source control. Rotate any key that has previously been committed.

## Running the Application

Development mode:

```bash
npm run start:dev
```

Standard mode:

```bash
npm run start
```

Production build:

```bash
npm run build
npm run start:prod
```

The server defaults to `http://localhost:3000`.

## API Endpoints

### Generate an AI response

```http
POST /sendPromptToAI
Content-Type: application/json

{
  "prompt": "Suggest a fun Twitch stream project"
}
```

### Generate and play speech

```http
POST /sendAudio
Content-Type: application/json

{
  "prompt": "Welcome to the stream!"
}
```

The TTS service converts the text to MP3 audio and attempts to play it through the server environment.

### Run the Twitch demo prompt

```http
GET /sendPromptToAI
```

This endpoint asks OpenAI: `what are we coding today?`

## Testing

```bash
npm test
npm run test:watch
npm run test:e2e
npm run test:cov
```

## Project Structure

```text
src/
├── ai/                  # OpenAI prompt endpoint and service
├── twitch/              # Predefined Twitch demo endpoint and service
├── tts/                 # ElevenLabs text-to-speech endpoint and service
├── models/              # Shared request DTO
├── app.module.ts        # Module and provider registration
└── main.ts              # Application bootstrap
```

## Available Scripts

| Command | Purpose |
|---|---|
| `npm run start:dev` | Start with watch mode |
| `npm run start:debug` | Start with the Node debugger |
| `npm run start:prod` | Run the compiled production output |
| `npm run build` | Compile the project |
| `npm run lint` | Run ESLint and apply fixes |
| `npm run format` | Format source and test files |
| `npm test` | Run unit tests |

## Current Status

This repository is an early integration prototype rather than a complete Twitch bot. It does not yet implement Twitch IRC or EventSub subscriptions, OAuth, live chat message handling, moderation, response queues, or sending generated speech to a broadcast workflow.

## What is a Twitch Bot?

Twitch bots are automated programs that interact with Twitch services, often used to enhance streamers' capabilities on the platform. They can perform a variety of tasks, such as moderating chat, providing automated responses, or integrating with other services like games or social media.

This project currently implements a basic framework for a Twitch bot using NestJS. It can generate text responses using OpenAI and convert those responses to speech using ElevenLabs, but it does not yet include features like chat moderation, event handling, or integration with Twitch's IRC or EventSub systems.
