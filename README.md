# NRT Discord Setup Bot V2 - Supabase

Diese Version nutzt dieselbe Supabase-Tabelle `setups` wie deine NRT Setup App.

## Start

```bash
npm install
npm run deploy
npm start
```

## .env

`.env.example` kopieren und in `.env` umbenennen.

```env
DISCORD_TOKEN=...
DISCORD_CLIENT_ID=...
DISCORD_GUILD_ID=...
SUPABASE_URL=https://dein-projekt.supabase.co
SUPABASE_ANON_KEY=dein_anon_key
```

Commands:
- `/setup-list`
- `/setup-show`
- `/setup-search`
- `/setup-compare`
- `/setup-save`
- `/setup-delete`
