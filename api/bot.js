const { Telegraf } = require('telegraf')
const dotenv = require('dotenv')

dotenv.config()
const bot = new Telegraf(process.env.BOT_TOKEN)

bot.start(async ctx => {
    return ctx.reply(
        "🌌 *Welcome to Cosmic Flare!* 🌌\n\nI am your anonymous bridge to *Rising Flare*.\nType /help to discover everything I can do for you! 🚀",
        {
            parse_mode: "Markdown",
            reply_to_message_id: ctx.message?.message_id,
            allow_sending_without_reply: true
        }
    )
})

bot.help((ctx) => {
    const helpMessage =
        "🤖 *Cosmic Flare Help Menu*\n\n" +
        "Here are the commands you can use:\n\n" +
        "❓ /help - Show this help message.\n\n" +
        "✉️ *Forwarding:*\n" +
        "Simply send me any text, photo, or video, and I will anonymously forward it to the Rising Flare.";

    ctx.reply(helpMessage, { parse_mode: 'Markdown' });
})

bot.on('sticker', (ctx) => {
    if (ctx.chat.type === 'private') {
        ctx.reply('Stickers are not supported, please use emoji 🙃')
    }
})

// Graceful stops
process.once('SIGINT', () => bot.stop('SIGINT'))
process.once('SIGTERM', () => bot.stop('SIGTERM'))

// Main Message Handler
bot.on('message', async (ctx) => {
    if (ctx.chat.type !== 'private') return

    try {
        await ctx.telegram.copyMessage(process.env.GROUP_ID, ctx.message.chat.id, ctx.message.message_id)
        await ctx.reply('✅ *Sent!*\nYour message has been anonymously forwarded to *Rising Flare*.\nHave a wonderful day! 🌟', { parse_mode: 'Markdown' })
    } catch (error) {
        console.error("Forwarding failed:", error)
        ctx.reply("Oops, something went wrong sending your message.")
    }
})

console.log('Bot is running')

module.exports = async (req, res) => {
    try {
        // Vercel parses the body automatically if it's JSON
        await bot.handleUpdate(req.body);
        res.status(200).send('OK');
    } catch (e) {
        console.error("Error in handler:", e);
        res.status(500).send('Error processing update');
    }
};
