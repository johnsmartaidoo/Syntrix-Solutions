import "dotenv/config";
import { Client, GatewayIntentBits, PermissionFlagsBits, ChannelType, EmbedBuilder, Events } from "discord.js";

for (const key of ["DISCORD_TOKEN", "DISCORD_CLIENT_ID"]) {
  if (!process.env[key]) throw new Error(`Missing ${key}`);
}
const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMembers] });
const blue = 0x2674e8;
const aiLastUsed = new Map();
const welcome = `**Connecting Technology. Empowering Business.**

Welcome to Syntrix Solutions, a digital solutions community focused on technology, business growth, digital innovation and professional networking.

**Get started**
1. Read #rules.
2. Introduce yourself in #introductions.
3. Explore #our-services.
4. Join #general-chat.
5. Need assistance? Use /ticket.

**Syntrix Solutions | Digital Solutions**`;
const rules = [
"**1. Respect everyone.** Harassment, discrimination, threats, bullying and personal attacks are prohibited.",
"**2. No spam or unsolicited advertising.** Do not flood channels or repeatedly post promotional links.",
"**3. Keep discussions relevant.** Use the appropriate channels and remain constructive.",
"**4. No scams or fraud.** Phishing, impersonation, fraudulent offers and suspicious schemes are prohibited.",
"**5. Protect personal information.** Never share private information without permission or request passwords and financial credentials.",
"**6. No malicious content.** Malware, harmful scripts and malicious links are prohibited.",
"**7. Respect intellectual property.** Share only content you own or are authorised to distribute.",
"**8. Follow staff instructions.** Follow reasonable directions from moderators and administrators.",
"**9. Use support channels properly.** Do not post confidential client information publicly.",
"**10. Enforcement.** Violations may result in warnings, message removal, timeouts or removal from the server."
].join("\n\n");
const slugify = value => value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const findChannel = (guild, name) => guild.channels.cache.find(c => { const s = slugify(c.name); return s === name || s.endsWith("-" + name); });
const findCategory = (guild, slug) => guild.channels.cache.find(c => { const s = slugify(c.name); return c.type === ChannelType.GuildCategory && (s === slug || s.endsWith("-" + slug)); });
const manager = i => i.memberPermissions?.has(PermissionFlagsBits.ManageGuild);
async function ephemeral(i, content) {
  if (i.deferred) return i.editReply({ content });
  if (i.replied) return i.followUp({ content, ephemeral: true });
  return i.reply({ content, ephemeral: true });
}
async function auditLog(guild, text) {
  const ch = process.env.BOT_LOG_CHANNEL_ID ? guild.channels.cache.get(process.env.BOT_LOG_CHANNEL_ID) : findChannel(guild, "bot-logs");
  if (ch?.isTextBased()) await ch.send({ embeds: [new EmbedBuilder().setColor(blue).setDescription(text).setTimestamp()] }).catch(() => {});
}
client.once(Events.ClientReady, c => {
  console.log(`Syntrix AI online as ${c.user.tag}`);
  c.user.setActivity("Syntrix Solutions");
});
client.on(Events.GuildMemberAdd, async member => {
  try {
    if (process.env.COMMUNITY_MEMBER_ROLE_ID) {
      const role = member.guild.roles.cache.get(process.env.COMMUNITY_MEMBER_ROLE_ID);
      const me = member.guild.members.me;
      if (role && me && role.position < me.roles.highest.position) await member.roles.add(role, "Syntrix default community role");
    }
    const ch = process.env.WELCOME_CHANNEL_ID ? member.guild.channels.cache.get(process.env.WELCOME_CHANNEL_ID) : findChannel(member.guild, "welcome");
    if (ch?.isTextBased()) await ch.send({ content: `Welcome ${member}!`, embeds: [new EmbedBuilder().setColor(blue).setTitle("Welcome to Syntrix Solutions").setDescription(welcome)] });
    await auditLog(member.guild, `New member joined: ${member.user.tag}`);
  } catch (e) { console.error("Join handler:", e); }
});
client.on(Events.InteractionCreate, async i => {
  if (!i.isChatInputCommand() || !i.guild) return;
  const g = i.guild;
  try {
    if (i.commandName === "syntrix-status") return ephemeral(i, `Syntrix AI is online. Server: **${g.name}**. Gateway latency: **${client.ws.ping} ms**.`);
    if (i.commandName === "ask") {
      const allowedChannels = (process.env.AI_ALLOWED_CHANNEL_IDS || "").split(",").map(x => x.trim()).filter(Boolean);
      if (allowedChannels.length && !allowedChannels.includes(i.channelId)) {
        return ephemeral(i, "Syntrix AI questions are not enabled in this channel.");
      }
      const last = aiLastUsed.get(i.user.id) || 0;
      if (Date.now() - last < 10000) return ephemeral(i, "Please wait 10 seconds between AI questions.");
      aiLastUsed.set(i.user.id, Date.now());
      await i.deferReply({ ephemeral: true });
      const base = (process.env.AI_API_BASE_URL || "https://openrouter.ai/api/v1").replace(/\/+$/, "");
      let model = process.env.AI_MODEL || "openrouter/free";
      if (!model) {
        const modelResponse = await fetch(`${base}/models`, { signal: AbortSignal.timeout(15000) });
        if (!modelResponse.ok) throw new Error("AI provider model list request failed.");
        const modelData = await modelResponse.json();
        model = modelData.data?.[0]?.id;
      }
      if (!model) throw new Error("No AI model is configured. Set AI_MODEL in the deployment variables.");
      const headers = { "Content-Type": "application/json" };
      if (!process.env.AI_API_KEY) throw new Error("AI_API_KEY is not configured.");
      headers.Authorization = `Bearer ${process.env.AI_API_KEY}`;
      headers["HTTP-Referer"] = process.env.AI_APP_URL || "https://syntrix-solutions.com";
      headers["X-Title"] = "Syntrix AI";
      const aiResponse = await fetch(`${base}/chat/completions`, {
        method: "POST", headers,
        signal: AbortSignal.timeout(60000),
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: "You are Syntrix AI, the community assistant for Syntrix Solutions. Be professional, concise and helpful. Explain Syntrix services when relevant. Do not claim to perform Discord administrative actions; direct users to the appropriate server staff or bot commands." },
            { role: "user", content: i.options.getString("question", true) }
          ],
          temperature: 0.4,
          max_tokens: 500
        })
      });
      if (!aiResponse.ok) throw new Error(`AI provider returned HTTP ${aiResponse.status}. Check the API key, model and provider limits.`);
      const result = await aiResponse.json();
      const answer = result.choices?.[0]?.message?.content;
      if (!answer) throw new Error("The model returned an empty response.");
      return i.editReply(answer.length > 1900 ? answer.slice(0, 1890) + "…" : answer);
    }
    if (i.commandName === "setup-check") {
      if (!manager(i)) return ephemeral(i, "Manage Server permission is required.");
      await g.channels.fetch(); await g.roles.fetch();
      const expected = {
        "start-here": ["welcome","rules","announcements","choose-your-roles"],
        "syntrix-community": ["general-chat","introductions","ideas-and-feedback","business-networking","technology-updates"],
        "our-services": ["our-services","digital-marketing","ai-and-automation","discord-solutions","virtual-assistance"],
        "client-services": ["open-a-ticket","client-resources","project-updates"],
        "team-hq": ["team-chat","project-management","team-announcements","bot-logs"]
      };
      const lines = [];
      for (const [cat, names] of Object.entries(expected)) {
        lines.push(`**${cat}** ${findCategory(g,cat) ? "✓" : "✗"}`);
        for (const n of names) lines.push(`${g.channels.cache.some(c => { const s = slugify(c.name); return s === n || s.endsWith("-" + n); }) ? "✓" : "✗"} #${n}`);
      }
      lines.push("**Roles**");
      for (const n of ["Owner","Administrator","Moderator","Support Agent","Client","Community Member","Syntrix AI"]) lines.push(`${g.roles.cache.some(r => r.name === n) ? "✓" : "✗"} ${n}`);
      return i.reply({ embeds: [new EmbedBuilder().setColor(blue).setTitle("Syntrix Setup Audit").setDescription(lines.join("\n"))], ephemeral: true });
    }
    if (i.commandName === "post-welcome" || i.commandName === "post-rules") {
      if (!manager(i)) return ephemeral(i, "Manage Server permission is required.");
      const isWelcome = i.commandName === "post-welcome";
      const ch = process.env[isWelcome ? "WELCOME_CHANNEL_ID" : "RULES_CHANNEL_ID"]
        ? g.channels.cache.get(process.env[isWelcome ? "WELCOME_CHANNEL_ID" : "RULES_CHANNEL_ID"])
        : findChannel(g, isWelcome ? "welcome" : "rules");
      if (!ch?.isTextBased()) return ephemeral(i, `Cannot find #${isWelcome ? "welcome" : "rules"}.`);
      const embed = new EmbedBuilder().setColor(blue)
        .setTitle(isWelcome ? "Welcome to Syntrix Solutions" : "Syntrix Solutions — Community Rules")
        .setDescription(isWelcome ? welcome : rules);
      await ch.send({ embeds: [embed] });
      await auditLog(g, `${i.user.tag} published ${isWelcome ? "the welcome message" : "the rules"}.`);
      return ephemeral(i, `Published successfully in ${ch}.`);
    }
    if (i.commandName === "ticket") {
      await i.deferReply({ ephemeral: true });
      const category = process.env.TICKET_CATEGORY_ID ? g.channels.cache.get(process.env.TICKET_CATEGORY_ID) : findCategory(g,"client-services");
      if (!category || category.type !== ChannelType.GuildCategory) return ephemeral(i, "Cannot find CLIENT SERVICES category.");
      const prior = g.channels.cache.find(c => c.parentId === category.id && c.topic === `syntrix-ticket:${i.user.id}`);
      if (prior) return ephemeral(i, `You already have an open ticket: ${prior}`);
      const support = process.env.SUPPORT_ROLE_ID ? g.roles.cache.get(process.env.SUPPORT_ROLE_ID) : g.roles.cache.find(r => r.name === "Support Agent");
      const overwrites = [
        { id: g.roles.everyone.id, deny: [PermissionFlagsBits.ViewChannel] },
        { id: i.user.id, allow: [PermissionFlagsBits.ViewChannel,PermissionFlagsBits.SendMessages,PermissionFlagsBits.ReadMessageHistory,PermissionFlagsBits.AttachFiles] },
        { id: client.user.id, allow: [PermissionFlagsBits.ViewChannel,PermissionFlagsBits.SendMessages,PermissionFlagsBits.ReadMessageHistory,PermissionFlagsBits.ManageChannels] }
      ];
      if (support) overwrites.push({ id: support.id, allow: [PermissionFlagsBits.ViewChannel,PermissionFlagsBits.SendMessages,PermissionFlagsBits.ReadMessageHistory] });
      const channel = await g.channels.create({
        name: `ticket-${i.user.username.toLowerCase().replace(/[^a-z0-9-]/g,"").slice(0,16)}`,
        type: ChannelType.GuildText, parent: category.id, topic: `syntrix-ticket:${i.user.id}`,
        permissionOverwrites: overwrites, reason: `Support request by ${i.user.tag}`
      });
      await channel.send({ content: `${i.user} ${support ? `<@&${support.id}>` : "Support team"}`, embeds: [new EmbedBuilder().setColor(blue).setTitle("Syntrix Support Ticket").setDescription("Please describe the assistance you need. A support agent will respond as soon as possible. Use /close-ticket when resolved.")] });
      await auditLog(g, `Ticket opened by ${i.user.tag}: ${channel.name}`);
      return ephemeral(i, `Your private support ticket is ready: ${channel}`);
    }
    if (i.commandName === "close-ticket") {
      const ch = i.channel;
      if (!ch || ch.type !== ChannelType.GuildText || !ch.topic?.startsWith("syntrix-ticket:")) return ephemeral(i, "Use this command inside a Syntrix ticket.");
      const ownerId = ch.topic.split(":")[1];
      const support = process.env.SUPPORT_ROLE_ID ? g.roles.cache.get(process.env.SUPPORT_ROLE_ID) : g.roles.cache.find(r => r.name === "Support Agent");
      const allowed = i.user.id === ownerId || manager(i) || (support && i.member.roles.cache.has(support.id));
      if (!allowed) return ephemeral(i, "Only the ticket owner, Support Agent or server manager can close this ticket.");
      await ephemeral(i, "Ticket closed. Deleting this channel in five seconds.");
      await auditLog(g, `Ticket ${ch.name} closed by ${i.user.tag}`);
      setTimeout(() => ch.delete("Syntrix ticket closed").catch(console.error), 5000);
    }
  } catch (e) {
    console.error(`Command ${i.commandName} failed:`, e);
    await ephemeral(i, "Command failed. Check bot logs and verify channel and role permissions.");
  }
});
client.login(process.env.DISCORD_TOKEN);
