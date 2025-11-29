const { Events } = require("discord.js");
const reactions = require('../reactions.json');
module.exports = {
  name: Events.MessageCreate,
  once: false,
  async execute(interaction){
interaction.react(reactions[interaction.guild.id].emoji);
  }
  
}