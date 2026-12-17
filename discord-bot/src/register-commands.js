import "dotenv/config";
import { REST, Routes, SlashCommandBuilder, PermissionFlagsBits } from "discord.js";

for (const key of ["DISCORD_TOKEN", "DISCORD_CLIENT_ID"]) {
  if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
}

const commands = [
  new SlashCommandBuilder().setName("syntrix-status").setDescription("Check Syntrix AI connectivity."),\n  new SlashCommandBuilder().setName("ask").setDescription("Ask Syntrix AI a question.").addStringOption(option => option.setName("question").setDescription("Your question for Syntrix AI").setRequired(true).setMaxLength(1500)),
  new SlashCommandBuilder().setName("setup-check").setDescription("Audit server categories, channels and roles.").setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  new SlashCommandBuilder().setName("post-welcome").setDescription("Publish the Syntrix welcome message.").setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  new SlashCommandBuilder().setName("post-rules").setDescription("Publish the Syntrix community rules.").setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild),
  new SlashCommandBuilder().setName("ticket").setDescription("Create a private support ticket."),
  new SlashCommandBuilder().setName("close-ticket").setDescription("Close the support ticket in this channel.")
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);
const route = process.env.DISCORD_GUILD_ID
  ? Routes.applicationGuildCommands(process.env.DISCORD_CLIENT_ID, process.env.DISCORD_GUILD_ID)
  : Routes.applicationCommands(process.env.DISCORD_CLIENT_ID);
await rest.put(route, { body: commands });
console.log(`Registered ${commands.length} Syntrix AI commands.`);
