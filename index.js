const express = require("express");
const { Client, GatewayIntentBits } = require("discord.js");

const BOT_TOKEN = process.env.BOT_TOKEN;
const API_KEY = process.env.API_KEY;

const app = express();
app.use(express.json());

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

let bans = {};

app.get("/bans", (req, res) => {
  if (req.query.auth !== API_KEY) return res.sendStatus(403);
  res.json(bans);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ban") {
    const userid = interaction.options.getString("userid");
    bans[userid] = true;
    await interaction.reply(`Banned ${userid}`);
  }
});

client.login(BOT_TOKEN);

const PORT = process.env.PORT || 3000;
app.listen(PORT);
