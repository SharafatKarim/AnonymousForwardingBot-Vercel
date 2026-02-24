# Telegram Anonymous Forwarding Bot

A Telegram bot that anonymously forwards messages (text, photos, videos) from private chats to a specific group, ensuring the privacy of your users.

> This is the migrated version of the original [Telegram Anonymous Forwarding Bot - netlify](https://github.com/SharafatKarim/AnonymousForwardingBot) serverless, but with vercel!

## Features

- **Anonymous Forwarding** – Any message sent to the bot is forwarded to the configured group without revealing the sender's identity.
- **Sticker Guard** – Notifies users that stickers are not supported and to use emoji instead.

## Commands

| Command | Description |
|---------|-------------|
| `/start` | Welcome message |
| `/help` | Show the help menu |

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/)
- A Telegram bot token from [@BotFather](https://t.me/BotFather)
- The Telegram group ID where messages should be forwarded

### Installation

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```

2. Copy `.env.sample` to `.env` and fill in the values:
   ```env
   BOT_TOKEN=your_telegram_bot_token
   GROUP_ID=your_group_id
   ```

### Deploy to Vercel

1. Push the project to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/).
3. Add the environment variables (`BOT_TOKEN`, `GROUP_ID`) in the Vercel project settings.
4. Set the Telegram webhook to your Vercel deployment URL:
   ```
   https://api.telegram.org/bot<BOT_TOKEN>/setWebhook?url=https://<your-vercel-domain>/api/bot
   ```

### Run Locally

```bash
npm start
```

