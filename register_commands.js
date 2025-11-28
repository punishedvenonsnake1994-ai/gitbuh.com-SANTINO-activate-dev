import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const APP_ID = process.env.CLIENT_ID;
const TOKEN = process.env.BOT_TOKEN;
const GUILD_ID = process.env.GUILD_ID || null; // optional: if you want guild-scoped commands during development

if (!APP_ID || !TOKEN) {
  console.error("Set CLIENT_ID and BOT_TOKEN in your environment.");
  process.exit(1);
}

const commands = [
  {
    name: "ping",
    description: "Responde con Pong",
  },
  {
    name: "echo",
    description: "Repite el texto que le des",
    options: [
      {
        name: "text",
        description: "Texto a repetir",
        type: 3,
        required: true
      }
    ]
  }
];

async function register() {
  const url = GUILD_ID
    ? `https://discord.com/api/v10/applications/${APP_ID}/guilds/${GUILD_ID}/commands`
    : `https://discord.com/api/v10/applications/${APP_ID}/commands`;

  const res = await fetch(url, {
    method: "PUT",
    headers: {
      "Authorization": `Bot ${TOKEN}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(commands)
  });

  if (!res.ok) {
    console.error("Error registering commands:", res.status, await res.text());
    process.exit(1);
  }

  const data = await res.json();
  console.log("Registered commands:", JSON.stringify(data, null, 2));
}

register();
