# Discord OAuth Setup Guide

## Overview
Imperium MC uses **Discord OAuth 2.0** for authentication. Players log in with Discord, no passwords needed. Optional: Link Minecraft username for in-game sync.

---

## Step 1: Create a Discord Application

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click **"New Application"**
3. Name it: **"Imperium MC"** (or your server name)
4. Accept ToS, click **"Create"**

---

## Step 2: Get Your OAuth Credentials

1. In your app, go to **"OAuth2"** → **"General"**
2. Copy your **Client ID** and **Client Secret**
   - **Client ID**: Public identifier for your app
   - **Client Secret**: KEEP THIS SECRET — never commit to git
3. Add both to your `.env.local` file:

```
DISCORD_CLIENT_ID=your_client_id_here
DISCORD_CLIENT_SECRET=your_client_secret_here
```

---

## Step 3: Set Redirect URI

1. In **OAuth2** → **General**, scroll to **Redirects**
2. Click **"Add Redirect"**
3. Add: `http://localhost:3000/api/auth/discord-callback` (for local dev)
4. For production, add: `https://yourdomain.com/api/auth/discord-callback`

---

## Step 4: Set Bot Permissions (Optional)

If you want a Discord bot for Minecraft linking:

1. Go to **"Bot"** in your app
2. Click **"Add Bot"**
3. Copy your **Bot Token** (needed for bot integration)
4. Under **"Scopes"**, select: `bot`
5. Under **"Permissions"**, select:
   - `Send Messages`
   - `Embed Links`
   - `Use Slash Commands`
6. Generate invite link in **OAuth2** → **URL Generator**
   - Scopes: `bot`
   - Permissions: (as above)
7. Share that link to invite the bot to your server

---

## Step 5: Test Login

1. Start your dev server: `npm run dev`
2. Go to `http://localhost:3000/login`
3. Click **"Login with Discord"**
4. Authorize the app (you only request `identify` scope — username + ID)
5. Should redirect to dashboard or account linking page

---

## Data Collection (Minimal)

We only request the `identify` scope, which gives us:
- **Discord ID** (unique identifier)
- **Discord Username** (for leaderboards)

We **never** request or store:
- Emails
- Passwords
- Message history
- Server access
- Any personal data

---

## Discord Bot Integration (For Minecraft Linking)

If you want players to link their Minecraft account via bot command:

1. Use your Bot Token from Step 4
2. Create a Discord bot that listens for `/link-minecraft [username]` command
3. When player runs command:
   - Validate Minecraft username (optional: check Mojang API)
   - Store link: Discord ID → Minecraft username
   - Reply: "Your account is now linked!"

Example command handler:
```javascript
client.on('interactionCreate', async (interaction) => {
  if (!interaction.isCommand()) return;

  if (interaction.commandName === 'link-minecraft') {
    const username = interaction.options.getString('username');
    // Validate & store username → Discord ID link
    await interaction.reply(`Minecraft account linked: ${username}`);
  }
});
```

---

## FAQ

**Q: Is my password safe?**
A: You never give us your password. Discord handles authentication via OAuth 2.0.

**Q: Can I revoke access?**
A: Yes! Go to Discord Settings → Authorized Apps → Imperium MC → "Disconnect"

**Q: What data do you store?**
A: Discord ID, Username, optional Minecraft username. See [Privacy Policy](/privacy)

**Q: Can I delete my account?**
A: Yes! Go to Dashboard → Settings → "Delete Account"

---

## Production Checklist

- [ ] Client Secret in `.env.local` (not `.env`)
- [ ] Redirect URI updated to production domain
- [ ] Bot invited to your Discord server
- [ ] Privacy Policy page live
- [ ] Terms of Service page live
- [ ] Test full login flow
- [ ] Monitor failed logins in server logs

---

## Troubleshooting

**"Invalid Client ID"**
- Check `.env.local` has correct `DISCORD_CLIENT_ID`
- Restart dev server: `npm run dev`

**"Redirect URI mismatch"**
- Exact match required in Discord app settings
- Check trailing slashes and http/https

**"Bot won't respond to commands"**
- Bot token needed (not OAuth token)
- Bot must be invited to server with right permissions
- Slash commands need to be registered

---

Contact: [Discord Server](https://discord.gg/9qdP3Uqx3q)
