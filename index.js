const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on('clientready', () => {
  console.log('${client.user.tag} is online!');
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

  await message.react('✅');
});

client.login('MTUwMzc1NTEzMTE1NjQzNDk4NA.GDIJEW.RXoi5eArQwQEmDOfCeA-G97sdylRrO8RllaPbE');