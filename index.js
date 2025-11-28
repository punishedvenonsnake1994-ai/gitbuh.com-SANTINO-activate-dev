import express from "express";
import { verifyKeyMiddleware } from "discord-interactions";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Use express.json to parse request bodies
app.use(express.json());

// Interaction verification middleware from discord-interactions
app.post(
  "/interactions",
  verifyKeyMiddleware(process.env.PUBLIC_KEY),
  (req, res) => {
    const interaction = req.body;

    // PING
    if (interaction.type === 1) {
      return res.send({ type: 1 });
    }

    // Slash command
    if (interaction.type === 2) {
      const { name } = interaction.data;

      if (name === "ping") {
        return res.send({
          type: 4,
          data: {
            content: "Pong! 🏓",
          },
        });
      }

      if (name === "echo") {
        const text = interaction.data.options?.find(o => o.name === "text")?.value || "Nada que repetir";
        return res.send({
          type: 4,
          data: {
            content: `Echo: ${text}`,
          },
        });
      }

      // default fallback
      return res.send({
        type: 4,
        data: {
          content: "Comando no reconocido.",
        },
      });
    }

    // Unknown interaction type
    res.status(400).send("Bad request");
  }
);

app.get("/", (req, res) => {
  res.send("Discord Interactions Bot is alive. Use /interactions for Discord callbacks.");
});

app.listen(PORT, () => {
  console.log(`Listening on port ${PORT}`);
});
