# Discord Interactions Bot

Repositorio minimal para crear un bot de **Discord** que reciba *interactions* (slash commands, botones, selects) vía endpoint HTTP.

## Qué incluye
- `index.js` — servidor Express que valida las interacciones con `discord-interactions`.
- `register_commands.js` — script para registrar slash commands (global o por guild).
- `commands` — ejemplo simple manejador (este repo mantiene manejadores simples embebidos).
- `.env.example` — variables de entorno necesarias.

## Requisitos
- Node 18+ recomendado
- Un dominio con HTTPS (o usar Replit / Railway / Render / Fly) para que Discord pueda alcanzar tu endpoint.
- En tu aplicación de Discord (Developer Portal) configura la **Interactions Endpoint URL**: `https://TU_DOMINIO/interactions`

## Uso
1. Copia `.env.example` a `.env` y completa `PUBLIC_KEY`, `BOT_TOKEN`, `CLIENT_ID`.
2. Instala dependencias:

```bash
npm install
```

3. Registra los comandos (recomendado con `GUILD_ID` para desarrollo):

```bash
npm run register
```

4. Inicia el servidor:

```bash
npm start
```

5. Configura la Interactions Endpoint URL en el Developer Portal a `https://TU_DOMINIO/interactions`.

## Despliegue
- **Render/Railway/Replit:** sube el repo y configura variables de entorno.
- **Heroku:** añade `Procfile` con `web: npm start`.

## Notas
- Usamos `verifyKeyMiddleware` para asegurar que las peticiones provienen de Discord.
- Para comandos más complejos se recomienda separar la lógica en módulos y procesar opciones/ephemeral responses.

