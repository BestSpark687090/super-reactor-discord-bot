const { Events, EmbedBuilder } = require("discord.js");
const reactions = require('../reactions.json');
const fs = require('node:fs');
const string = 
`Thank you for adding Auto Reactor to your server.
This bot will automatically react to any message sent.
You may choose the emoji by running the command \`/setemoji\`.
The default emoji is :watermelon:
Why? Why not.`
module.exports = {
  name: Events.GuildCreate,
  execute(guild){
    const embed = new EmbedBuilder()
      .setColor("Red")
      .setTitle("Auto Reactor")
      .setDescription(string)
    guild.systemChannel.send({embeds: [embed]});
    console.log(`Joined ${guild.name}`);
    reactions[guild.id] = {}
    reactions[guild.id].emoji = "🍉"
    reactions[guild.id].enabled = true;
    fs.writeFileSync(path.join(__dirname, "../reactions.json"), JSON.stringify(reactions))
  }
}