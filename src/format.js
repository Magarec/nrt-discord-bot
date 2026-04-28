import { EmbedBuilder } from "discord.js";

export const compareFields = [
  ["Reifen VL", "tyre_fl"], ["Reifen VR", "tyre_fr"], ["Reifen HL", "tyre_rl"], ["Reifen HR", "tyre_rr"],
  ["Spur VL", "toe_fl"], ["Spur VR", "toe_fr"], ["Spur HL", "toe_rl"], ["Spur HR", "toe_rr"],
  ["Sturz VL", "camber_fl"], ["Sturz VR", "camber_fr"], ["Sturz HL", "camber_rl"], ["Sturz HR", "camber_rr"],
  ["Nachlauf VL", "caster_fl"], ["Nachlauf VR", "caster_fr"],
  ["TC1", "tc1"], ["ABS", "abs"], ["ECU Map", "ecu_map"], ["TC2", "tc2"],
  ["Bremsverteilung", "brake_bias"], ["Lenkübersetzung", "steering_ratio"],
  ["Lenkrate VL", "steer_rate_fl"], ["Lenkrate VR", "steer_rate_fr"], ["Lenkrate HL", "steer_rate_rl"], ["Lenkrate HR", "steer_rate_rr"],
  ["Dämpfungsrate VL", "damp_rate_fl"], ["Dämpfungsrate VR", "damp_rate_fr"], ["Dämpfungsrate HL", "damp_rate_rl"], ["Dämpfungsrate HR", "damp_rate_rr"],
  ["Federweg VL", "travel_fl"], ["Federweg VR", "travel_fr"], ["Federweg HL", "travel_rl"], ["Federweg HR", "travel_rr"],
  ["Stabi vorne", "arb_front"], ["Stabi hinten", "arb_rear"], ["Vorspannung Diff", "diff_preload"],
  ["Druckstufe VL", "bump_fl"], ["Druckstufe VR", "bump_fr"], ["Druckstufe HL", "bump_rl"], ["Druckstufe HR", "bump_rr"],
  ["Schnelle Druckstufe VL", "fast_bump_fl"], ["Schnelle Druckstufe VR", "fast_bump_fr"], ["Schnelle Druckstufe HL", "fast_bump_rl"], ["Schnelle Druckstufe HR", "fast_bump_rr"],
  ["Zugstufe VL", "rebound_fl"], ["Zugstufe VR", "rebound_fr"], ["Zugstufe HL", "rebound_rl"], ["Zugstufe HR", "rebound_rr"],
  ["Schnelle Zugstufe VL", "fast_rebound_fl"], ["Schnelle Zugstufe VR", "fast_rebound_fr"], ["Schnelle Zugstufe HL", "fast_rebound_rl"], ["Schnelle Zugstufe HR", "fast_rebound_rr"],
  ["Bodenfreiheit vorne", "ride_height_front"], ["Bodenfreiheit hinten", "ride_height_rear"],
  ["Heckflügel", "rear_wing"], ["Diffusor", "diffuser"],
  ["Bremsluftkanal vorne", "brake_duct_front"], ["Bremsluftkanal hinten", "brake_duct_rear"]
];

function value(setup, key) {
  return setup?.[key] && String(setup[key]).trim() ? String(setup[key]).trim() : "-";
}

export function setupEmbed(setup) {
  return new EmbedBuilder()
    .setColor(0x24ff9a)
    .setTitle(`🏁 ${setup.title || "Unbenanntes Setup"}`)
    .setDescription(`**${setup.track || "-"}** · **${setup.car || "-"}**`)
    .addFields(
      { name: "Fahrer", value: setup.driver || "-", inline: true },
      { name: "Rating", value: setup.rating ? `${setup.rating}/5` : "-", inline: true },
      { name: "Reifen", value: `VL ${value(setup, "tyre_fl")} / VR ${value(setup, "tyre_fr")} / HL ${value(setup, "tyre_rl")} / HR ${value(setup, "tyre_rr")}` },
      { name: "Elektronik", value: `TC1 ${value(setup, "tc1")} / ABS ${value(setup, "abs")} / ECU ${value(setup, "ecu_map")} / TC2 ${value(setup, "tc2")}` },
      { name: "Mechanischer Grip", value: `BB ${value(setup, "brake_bias")} / Lenkung ${value(setup, "steering_ratio")} / Stabi V ${value(setup, "arb_front")} / Stabi H ${value(setup, "arb_rear")} / Diff ${value(setup, "diff_preload")}` },
      { name: "Spoiler", value: `Boden V ${value(setup, "ride_height_front")} / Boden H ${value(setup, "ride_height_rear")} / Wing ${value(setup, "rear_wing")} / Diffusor ${value(setup, "diffuser")}` }
    )
    .setFooter({ text: `Setup ID: ${setup.id}` })
    .setTimestamp(setup.created_at ? new Date(setup.created_at) : new Date());
}

export function compareText(a, b) {
  const changed = compareFields.map(([label, key]) => {
    const va = value(a, key);
    const vb = value(b, key);
    return va === vb ? null : `**${label}:** ${va} → ${vb}`;
  }).filter(Boolean);

  return changed.length ? changed.join("\n").slice(0, 3900) : "Keine Unterschiede gefunden.";
}
