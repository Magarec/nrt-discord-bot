import { SlashCommandBuilder } from "discord.js";

export const commands = [
  new SlashCommandBuilder()
    .setName("setup-save")
    .setDescription("Speichert ein einfaches ACC Setup in Supabase")
    .addStringOption(o => o.setName("title").setDescription("Setup Name").setRequired(true))
    .addStringOption(o => o.setName("track").setDescription("Strecke").setRequired(true))
    .addStringOption(o => o.setName("car").setDescription("Fahrzeug").setRequired(true))
    .addStringOption(o => o.setName("driver").setDescription("Fahrer").setRequired(false))
    .addStringOption(o => o.setName("tyres").setDescription("Reifen: VL/VR/HL/HR").setRequired(false))
    .addStringOption(o => o.setName("electronics").setDescription("TC1/ABS/ECU/TC2").setRequired(false))
    .addStringOption(o => o.setName("aero").setDescription("BodenV/BodenH/Wing/Diffusor").setRequired(false))
    .addIntegerOption(o => o.setName("rating").setDescription("Rating 1-5").setMinValue(1).setMaxValue(5).setRequired(false)),
  new SlashCommandBuilder().setName("setup-list").setDescription("Zeigt die letzten gespeicherten Setups aus Supabase"),
  new SlashCommandBuilder().setName("setup-show").setDescription("Zeigt ein Setup aus Supabase").addStringOption(o => o.setName("query").setDescription("Setup ID oder Name").setRequired(true)),
  new SlashCommandBuilder().setName("setup-search").setDescription("Sucht Setups").addStringOption(o => o.setName("query").setDescription("Suchbegriff").setRequired(true)),
  new SlashCommandBuilder().setName("setup-compare").setDescription("Vergleicht zwei Setups").addStringOption(o => o.setName("setup_a").setDescription("Setup A ID oder Name").setRequired(true)).addStringOption(o => o.setName("setup_b").setDescription("Setup B ID oder Name").setRequired(true)),
  new SlashCommandBuilder().setName("setup-delete").setDescription("Löscht ein Setup aus Supabase").addStringOption(o => o.setName("id").setDescription("Setup ID").setRequired(true))
];

export const commandJson = commands.map(command => command.toJSON());
