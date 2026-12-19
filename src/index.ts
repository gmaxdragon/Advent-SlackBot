import { App } from '@slack/bolt';
import { config } from 'dotenv';

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event("member_joined_channel", async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome here,<@${event.user}>! Before you start doing anything, please watch this video: https://www.youtube.com/watch?v=zL19uMsnpSU&list=RDzL19uMsnpSU&start_radio=1`)
        }
    });
  await app.start(process.env.PORT || 3000);

  app.logger.info('Your Slack bot is running!')
})();

app.message(':smile:', async ({ message, say }) => {
  if (
    message.subtype === undefined ||
    message.subtype === 'bot_message' ||
    message.subtype === 'file_share' ||
    message.subtype === 'thread_broadcast'
  ) {
    await say(`Hello, <@${message.user}>, please watch this video: https://www.youtube.com/watch?v=zL19uMsnpSU&list=RDzL19uMsnpSU&start_radio=1`);
  }
});

app.command('/help', async ({ command, ack, respond }) => {
  await ack();

  await respond(`${command.text}`);
});