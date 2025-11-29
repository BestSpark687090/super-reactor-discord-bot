const {SlashCommandBuilder} = require('discord.js');
const reactions = require('../reactions.json');
const fs = require('node:fs');
const path = require('node:path');
module.exports = {
  data: new SlashCommandBuilder()
    .setName('test')
    .setDescription('test'),
  async execute(interaction) {
    reactions[interaction.guild.id] = {}
    reactions[interaction.guild.id].emoji = "🍉"
    reactions[interaction.guild.id].enabled = true;
    fs.writeFileSync(path.join(__dirname, "../reactions.json"), JSON.stringify(reactions))
    await interaction.reply('test')
  }
}