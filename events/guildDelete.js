const reactions = require('../reactions.json');
const { Events } = require("discord.js");
module.exports = {
  name: Events.GuildDelete,
  execute(guild){
    reactions[guild.id] = null;
    fs.writeFileSync(path.join(__dirname, "../reactions.json"), JSON.stringify(reactions))
    // its fine leaving it as is... for now.
    // but todo: actually make it remove it
    // and not just set it to null
  }
}