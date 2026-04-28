import "dotenv/config";
import { Client, Events, GatewayIntentBits, EmbedBuilder } from "discord.js";
import { addSetup, deleteSetup, findSetup, readSetups, searchSetups } from "./storage.js";
import { compareText, setupEmbed } from "./format.js";

const token = process.env.DISCORD_TOKEN;

if (!token) {
  console.error("DISCORD_TOKEN fehlt. Bitte .env Datei prüfen.");
  process.exit(1);
}

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (readyClient) => {
  console.log(`NRT Setup Bot V2 online als ${readyClient.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  try {
    if (interaction.commandName === "setup-save") {
      const tyres = split4(interaction.options.getString("tyres"));
      const electronics = split4(interaction.options.getString("electronics"));
      const aero = split4(interaction.options.getString("aero"));

      const setup = {
        title: interaction.options.getString("title"),
        track: interaction.options.getString("track"),
        car: interaction.options.getString("car"),
        driver: interaction.options.getString("driver") || interaction.user.username,
        rating: interaction.options.getInteger("rating") || 3,
        visibility: "public",
        weather: "Trocken",
        tyre_fl: tyres[0], tyre_fr: tyres[1], tyre_rl: tyres[2], tyre_rr: tyres[3],
        tc1: electronics[0], abs: electronics[1], ecu_map: electronics[2], tc2: electronics[3],
        ride_height_front: aero[0], ride_height_rear: aero[1], rear_wing: aero[2], diffuser: aero[3]
      };

      const saved = await addSetup(setup);
      await interaction.reply({ embeds: [setupEmbed(saved)] });
      return;
    }

    if (interaction.commandName === "setup-list") {
      const setups = (await readSetups()).slice(0, 10);
      if (!setups.length) {
        await interaction.reply("Noch keine Setups in Supabase gespeichert.");
        return;
      }

      const text = setups.map((setup, index) =>
        `**${index + 1}. ${setup.title || "Unbenannt"}** · ${setup.track || "-"} · ${setup.car || "-"}\nID: \`${setup.id}\``
      ).join("\n\n");

      await interaction.reply({ embeds: [new EmbedBuilder().setColor(0x00a8ff).setTitle("📚 NRT Setups").setDescription(text)] });
      return;
    }

    if (interaction.commandName === "setup-show") {
      const setup = await findSetup(interaction.options.getString("query"));
      if (!setup) {
        await interaction.reply({ content: "Setup nicht gefunden.", ephemeral: true });
        return;
      }
      await interaction.reply({ embeds: [setupEmbed(setup)] });
      return;
    }

    if (interaction.commandName === "setup-search") {
      const results = await searchSetups(interaction.options.getString("query"));
      if (!results.length) {
        await interaction.reply({ content: "Keine Setups gefunden.", ephemeral: true });
        return;
      }
      const text = results.map(setup => `**${setup.title || "Unbenannt"}** · ${setup.track || "-"} · ${setup.car || "-"}\nID: \`${setup.id}\``).join("\n\n");
      await interaction.reply({ embeds: [new EmbedBuilder().setColor(0x24ff9a).setTitle("🔎 Suchergebnisse").setDescription(text)] });
      return;
    }

    if (interaction.commandName === "setup-compare") {
      const a = await findSetup(interaction.options.getString("setup_a"));
      const b = await findSetup(interaction.options.getString("setup_b"));

      if (!a || !b) {
        await interaction.reply({ content: "Mindestens eines der Setups wurde nicht gefunden.", ephemeral: true });
        return;
      }

      const embed = new EmbedBuilder()
        .setColor(0x24ff9a)
        .setTitle("🆚 Setup Vergleich")
        .setDescription(`**${a.title}** vs **${b.title}**\n\n${compareText(a, b)}`);

      await interaction.reply({ embeds: [embed] });
      return;
    }

    if (interaction.commandName === "setup-delete") {
      const id = interaction.options.getString("id");
      await deleteSetup(id);
      await interaction.reply({ content: `Setup \`${id}\` wurde gelöscht.`, ephemeral: true });
      return;
    }
  } catch (error) {
    console.error(error);
    const msg = error?.message ? `Fehler: ${error.message}` : "Fehler beim Ausführen des Commands.";
    if (interaction.replied || interaction.deferred) {
      await interaction.followUp({ content: msg, ephemeral: true });
    } else {
      await interaction.reply({ content: msg, ephemeral: true });
    }
  }
});

function split4(value) {
  if (!value) return ["", "", "", ""];
  return value.split("/").map(part => part.trim()).concat(["", "", "", ""]).slice(0, 4);
}

client.login(token);
