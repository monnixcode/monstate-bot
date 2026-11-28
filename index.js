require('dotenv').config();
const { Client, GatewayIntentBits, Events, REST, Routes,
  SlashCommandBuilder } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers],
});

const commands = [
  new SlashCommandBuilder()
    .setName('ping').setDescription('Check if the bot is alive'),
].map(c => c.toJSON());

client.once(Events.ClientReady, async () => {
  const rest = new REST().setToken(process.env.TOKEN);
  await rest.put(
    Routes.applicationGuildCommands(process.env.CLIENT_ID, process.env.GUILD_ID),
    { body: commands }
  );
  console.log(`Logged in as ${client.user.tag}`);
});

client.on(Events.InteractionCreate, async (i) => {
  if (i.isChatInputCommand() && i.commandName === 'ping') {
    await i.reply('Pong! 🎤');
  }
});

client.on(Events.GuildMemberAdd, (member) => {
  const ch = member.guild.channels.cache.find(c => c.name === 'welcome');
  if (ch) ch.send(`Welcome to MonStateRappers, ${member}! 🔥`);
});

client.login(process.env.TOKEN);
