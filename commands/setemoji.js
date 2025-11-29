const { SlashCommandBuilder } = require("discord.js");
const reactions = require("../reactions.json");
const fs = require("node:fs");
const path = require("node:path");
module.exports = {
  data: new SlashCommandBuilder()
    .setName("setemoji")
    .setDescription("Sets the emoji to react to messages with.")
    .addStringOption((option) =>
      option
        .setName("emoji")
        .setDescription("The emoji to react with.")
        .setRequired(true),
    ),
  async execute(interaction) {
    reactions[interaction.guildId].emoji = interaction.options.getString("emoji");
    fs.writeFileSync(path.join(__dirname, "../reactions.json"), JSON.stringify(reactions))
    await interaction.reply(
      `Set the emoji to ${interaction.options.getString("emoji")}!`,
    );

  },
};
