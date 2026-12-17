# Syntrix AI — Discord Bot

A separate Node.js Discord Gateway service for the Syntrix Solutions server. It does not change the website runtime.

## Commands
- `/syntrix-status`: bot connectivity and server status.
- `/ask`: sends a question to a locally running LM Studio OpenAI-compatible API.
- `/setup-check`: audits expected categories, channels and roles.
- `/post-welcome`: publishes the welcome embed.
- `/post-rules`: publishes the community rules embed.
- `/ticket`: creates a private support channel for the requester and Support Agent role.
- `/close-ticket`: closes a ticket by its owner, Support Agent or server manager.

The member-join handler posts a welcome message and can optionally assign Community Member when configured. The bot uses slash commands and does not request the Message Content privileged intent. AI replies use LM Studio locally; no OpenAI API key is required for this integration. If the bot is hosted remotely, `127.0.0.1` points to that host, not your PC, so configure a secure reachable model endpoint instead. Do not expose the LM Studio port publicly without authentication and network controls.

## Local setup
Requirements: Node.js 20+, Discord application and bot token.

1. Copy `.env.example` to `.env`.
2. Set `DISCORD_TOKEN`, `DISCORD_CLIENT_ID` and `DISCORD_GUILD_ID`.
3. Optionally configure the channel and role IDs.
4. Start the LM Studio local server with its OpenAI-compatible API enabled (default base URL `http://127.0.0.1:1234/v1`). Set `LM_STUDIO_MODEL` if you want to pin a specific loaded model. The bot and LM Studio must run on the same computer for the default localhost URL.
5. Run:
```bash
npm install
npm run register-commands
npm start
```
Guild-specific command registration is recommended for initial testing.

## Permissions and intents
Grant View Channels, Send Messages, Read Message History, Embed Links, Manage Channels and Use Application Commands. Grant Manage Roles only if automatic member-role assignment is enabled. Do not grant Administrator.

Enable **Server Members Intent** in Discord Developer Portal → Bot for the automatic member-join handler. The bot uses GuildMembers intent for this event. The bot's highest role must be above Community Member if auto-role assignment is enabled.

## Deployment
Deploy this directory as a separate Node.js service on Railway or a Render Background Worker. Set the service root directory to `discord-bot`, install command to `npm install`, and start command to `npm start`.

Set variables from `.env.example` as private service environment variables. Never commit `.env`, bot tokens or client secrets. Run `npm run register-commands` once after configuring variables, then keep `npm start` running.

## Safety notes
- The bot does not use Administrator permission.
- Ticket channels are private to the requester, Support Agent role and bot.
- `/setup-check` is read-only; it does not create or modify server structure.
- Configure Discord Rules Screening and AutoMod separately in Server Settings.
