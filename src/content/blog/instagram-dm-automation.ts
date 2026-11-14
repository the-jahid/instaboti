import type { Post } from "@/lib/blog";

export const dmAutomation: Post = {
  slug: "instagram-dm-automation",
  title: "Instagram DM Automation: How It Works, Tools and Free Options (2026)",
  metaTitle: "Instagram DM Automation Tools: Free & Paid (2026)",
  description:
    "What Instagram DM automation is, what Meta allows, the four kinds of tool (free built-ins, flow builders, AI agents, custom builds) and how to choose one.",
  tag: "Explainer",
  published: "2026-11-13",
  updated: "2026-11-13",
  keywords: [
    "instagram dm automation",
    "best instagram dm automation tool",
    "instagram dm automation tool free",
    "what is instagram automation",
    "can you automate instagram messages",
    "how to automate instagram messages",
    "instagram dm limit",
  ],
  answer:
    "Instagram DM automation means software replies to your Instagram Direct messages for you. Yes, you can automate Instagram messages, as long as the tool uses Meta's official Instagram messaging API and only replies to people who contacted you first. There are four kinds of tool: Instagram's free built-in replies, keyword flow builders, AI agents that answer open questions, and custom builds on the API. The best one depends on whether your customers ask predictable questions or open-ended ones.",
  takeaways: [
    "Automating replies is allowed. Sending DMs to people who never contacted you is not possible through the official API.",
    "The bot's window is 24 hours after a person's last message. A human agent gets 7 days.",
    "Five things can start an automated DM: an incoming message, a story reply, a story mention, a comment keyword and a click on a click-to-Direct ad.",
    "Free options exist, but they are either fixed text (Instagram's own tools) or small (ManyChat's free plan covers 25 active contacts a month).",
    "Meta publishes speed limits for the API (100 text messages a second, 750 comment private replies an hour) and no daily number for DMs sent by hand.",
  ],
  sections: [
    {
      id: "what-is-instagram-dm-automation",
      heading: "What is Instagram DM automation?",
      blocks: [
        {
          type: "p",
          text: "Instagram DM automation is the use of software to send and answer Instagram Direct messages without a person typing each one. The software connects to your professional account, is notified when someone messages, comments or replies to a story, and sends the reply you set up or one an AI writes from your business information.",
        },
        {
          type: "p",
          text: "\"Instagram automation\" is a wider term. It also covers scheduling posts and, in its bad form, bots that follow, like and comment to fake engagement. This guide is only about messages, where automation is supported by Meta.",
        },
      ],
    },
    {
      id: "is-it-allowed",
      heading: "Can you automate Instagram messages?",
      blocks: [
        {
          type: "p",
          text: "Yes. Meta provides an official Instagram messaging API for exactly this, and its policy sets what an automated account may and may not do.",
        },
        {
          type: "table",
          caption: "What Instagram DM automation can and can't do under Meta's rules",
          head: ["Allowed", "Not allowed or not possible"],
          rows: [
            ["Reply to anyone who sends you a DM, for 24 hours after their last message", "Message someone who has never messaged, commented or replied to you"],
            ["Send one private reply to a person who commented, within 7 days", "Send a second private reply to the same comment"],
            ["Include offers and links inside the 24-hour window", "Send sponsored messages or one-time notifications (Meta doesn't offer them on Instagram)"],
            ["Let a human answer for up to 7 days with the Human Agent tag", "Use the Human Agent tag for automated replies"],
            ["Run on Business and Creator accounts", "Run on personal accounts, or in group chats"],
          ],
        },
        {
          type: "p",
          text: "The tools that get accounts into trouble work outside this API. They log in with your password and send cold DMs in bulk. If a tool asks for your Instagram password instead of sending you to Instagram's own login screen, don't use it.",
        },
      ],
    },
    {
      id: "triggers",
      heading: "What can trigger an automated DM?",
      blocks: [
        {
          type: "p",
          text: "An automated DM always starts with something the other person did. These are the triggers the official API supports.",
        },
        {
          type: "table",
          head: ["Trigger", "What happens", "How long you can reply"],
          rows: [
            ["Incoming DM", "The person writes to you and the bot answers", "24 hours from their last message"],
            ["Story reply or reaction", "They respond to your Story, which arrives as a message", "24 hours"],
            ["Story mention", "They mention your account in their Story", "24 hours"],
            ["Comment keyword", "They comment a word such as LINK and get one private reply", "One message within 7 days. More only if they answer."],
            ["Click-to-Direct ad", "They tap an ad that opens a chat and send a first message", "Up to 7 days"],
          ],
        },
        {
          type: "p",
          text: "A new follow is not on this list. The public Instagram API has no new-follower trigger. Meta has tested a follow-triggered message with a limited set of partners since late 2025, and users describe it as beta and unreliable, so don't plan a campaign around it.",
        },
      ],
    },
    {
      id: "kinds-of-tool",
      heading: "What kinds of Instagram DM automation tool are there?",
      blocks: [
        {
          type: "p",
          text: "There are four kinds, and they solve different problems. Comparing two tools of different kinds is the most common way people pick the wrong one.",
        },
        {
          type: "table",
          caption: "The four kinds of Instagram DM automation tool",
          head: ["Kind", "Cost", "Understands free-text questions", "Works well for"],
          rows: [
            ["Instagram and Meta Business Suite built-ins", "Free", "No. Fixed text, or exact keywords", "A solo account with a handful of repeated questions"],
            ["Keyword flow builders, such as ManyChat", "Small free tier, then priced by contacts", "Only with AI features, usually on higher plans", "Giveaways, lead magnets and campaigns with one clear path"],
            ["AI chatbot makers, such as Instaboti", "Free to start", "Yes. Answers from your website, FAQs and price list", "Businesses whose customers ask open questions before buying"],
            ["Custom build on the API, or n8n", "Hosting plus your time, and Meta's App Review", "Whatever you build", "Developers with unusual needs"],
          ],
        },
      ],
    },
    {
      id: "free-tools",
      heading: "Which Instagram DM automation tools are free?",
      blocks: [
        {
          type: "p",
          text: "Three routes cost nothing to start. What matters is where each one stops.",
        },
        {
          type: "ul",
          items: [
            "**Instagram's built-in tools** are free with no usage cap we could find: instant reply, away message, up to four frequently asked questions, and keyword replies in Meta Business Suite with up to five keywords per response. All of them send fixed text. Our [auto reply guide](/blog/instagram-auto-reply-message-examples) shows how to set them up.",
            "**ManyChat's free plan** covers 25 active contacts a month, two channels and four live automations, with no AI. See [Is ManyChat free?](/blog/is-manychat-free) for the full price table.",
            "**Instaboti** is free to start with no credit card. You connect your account, add your business information and test an AI agent on real messages.",
          ],
        },
        {
          type: "cta",
          title: "Try an AI agent on your own DMs",
          text: "Instaboti answers Instagram DMs, comments and story replies from your own business information. Free to start, no credit card.",
        },
      ],
    },
    {
      id: "how-to-choose",
      heading: "How do you choose the best Instagram DM automation tool?",
      blocks: [
        {
          type: "p",
          text: "There is no single best Instagram DM automation tool. The best one for you is the one that fits how your customers write to you. Ask these seven questions.",
        },
        {
          type: "ol",
          items: [
            "**Does it use the official API?** You should log in on an Instagram or Facebook screen and approve permissions. You should never type your password into the tool.",
            "**Do your customers ask predictable or open questions?** \"Send me the link\" suits a keyword flow. \"Do you have this in a size 40 and can it arrive by Friday?\" needs AI.",
            "**Does it cover comments and story replies, or only DMs?** A lot of buying intent shows up under Reels, not in the inbox.",
            "**How does a human take over?** Look for a shared inbox and a way to switch the bot off for one conversation.",
            "**How is it priced?** Per-contact pricing grows with your audience. Work out the bill for a month when a post goes viral, not for an average month.",
            "**Which languages does it reply in?** If you sell across borders, test it in each language your customers use.",
            "**Can you get your data out?** Leads should reach your CRM, a spreadsheet or email without manual copying.",
          ],
        },
      ],
    },
    {
      id: "setup",
      heading: "How do you set up Instagram DM automation?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Switch to a professional account", body: "Business or Creator. Personal accounts can't use the messaging API." },
            { title: "Connect a tool through Instagram's login", body: "Approve access to messages and comments on Instagram's own screen." },
            { title: "Write or upload your answers", body: "Prices, policies, opening hours and the questions you get every day." },
            { title: "Turn on one trigger at a time", body: "Start with incoming DMs. Add a comment keyword and story replies once the answers are right." },
            { title: "Add a handover and test", body: "Message the account from a second profile, fix what's wrong, then go live." },
          ],
        },
        {
          type: "p",
          text: "The full walkthrough, with Meta's rules for each step, is in [How to make an Instagram chatbot](/blog/how-to-make-instagram-chatbot).",
        },
      ],
    },
    {
      id: "limits",
      heading: "What are the Instagram DM limits?",
      blocks: [
        {
          type: "p",
          text: "Meta publishes limits for messages sent through the API, counted per Instagram professional account. It does not publish a daily limit for DMs you type by hand, so any \"DMs per day\" number you see online is someone's estimate.",
        },
        {
          type: "table",
          caption: "Instagram messaging API rate limits, per professional account",
          head: ["What", "Limit"],
          rows: [
            ["Text, links, reactions and stickers", "100 calls a second"],
            ["Audio and video messages", "10 calls a second"],
            ["Private replies to comments on posts and Reels", "750 calls an hour"],
            ["Private replies to comments on a Live", "100 calls a second"],
            ["Reading conversations", "2 calls a second"],
            ["Length of a text message", "1,000 bytes"],
          ],
        },
        {
          type: "p",
          text: "For most businesses the limit that bites is the 750 an hour on comment replies. A Reel that collects 3,000 keyword comments in an hour takes four hours to work through, so the last people wait. Source: [Meta's Instagram Platform overview](https://developers.facebook.com/docs/instagram-platform/overview).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Instagram DM automation safe?",
      a: "Automation that runs through Instagram's official messaging API and follows Meta's messaging policy is a supported use of the platform. The risk comes from tools that log in with your password or send messages to people who never contacted you.",
    },
    {
      q: "Can I automatically DM new followers on Instagram?",
      a: "Not through the public API, which has no new-follower trigger. Meta has tested a follow-triggered message with a few partners, but it is limited and unreliable. A dependable alternative is to invite people to comment a keyword or reply to a story, which does open a conversation.",
    },
    {
      q: "How many DMs can I send on Instagram per day?",
      a: "Meta publishes no daily number for manual DMs. For the API it publishes speed limits instead: 100 text messages a second and 750 private replies to comments an hour, per professional account.",
    },
    {
      q: "Can I automate Instagram DMs with ChatGPT or n8n?",
      a: "Yes, if you build it on the official Instagram API. You need a Meta app, the messaging permissions, webhooks and, to serve accounts you don't own, App Review and Business Verification. An AI chatbot maker does that part for you.",
    },
    {
      q: "Does DM automation work on a personal Instagram account?",
      a: "No. The messaging API works with professional accounts only, meaning Business or Creator. Switching is free in the Instagram app settings.",
    },
    {
      q: "What is the best Instagram DM automation tool?",
      a: "It depends on your messages. For fixed offers and giveaways, a keyword flow builder is enough. For open questions about products, prices and bookings, an AI chatbot maker such as Instaboti fits better. For a few repeated questions, Instagram's free built-in replies may be all you need.",
    },
  ],
  sources: [
    { label: "Meta: Messenger Platform and IG Messaging API policy", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Instagram Platform overview (rate limits, account types)", url: "https://developers.facebook.com/docs/instagram-platform/overview" },
    { label: "Meta: Instagram messaging API with Instagram Login", url: "https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
    { label: "Meta Business Help Centre: automated responses in Meta Business Suite Inbox", url: "https://www.facebook.com/business/help/395965998733706" },
    { label: "ManyChat: pricing", url: "https://manychat.com/pricing" },
  ],
  related: ["how-to-make-instagram-chatbot", "is-manychat-free"],
};
