import "dotenv/config";
import { REST, Routes } from "discord.js";
import { commandJson } from "./commands.js";

const token = process.env.DISCORD_TOKEN;
const clientId = process.env.DISCORD_CLIENT_ID;
const guildId = process.env.DISCORD_GUILD_ID;

if (!token || !clientId || !guildId) {
  console.error("Bitte DISCORD_TOKEN, DISCORD_CLIENT_ID und DISCORD_GUILD_ID in .env eintragen.");
  process.exit(1);
}

const rest = new REST({ version: "10" }).setToken(token);

try {
  console.log("Slash Commands werden registriert...");
  await rest.put(Routes.applicationGuildCommands(clientId, guildId), { body: commandJson });
  console.log("Slash Commands erfolgreich registriert.");
} catch (error) {
  console.error(error);
  process.exit(1);
}
