import type { Post } from "@/lib/blog";

export const howToMakeChatbot: Post = {
  slug: "how-to-make-instagram-chatbot",
  title: "How to Make an Instagram Chatbot in 2026 (No Code, Step by Step)",
  metaTitle: "How to Make an Instagram AI Chatbot (No Code, 2026)",
  description:
    "Make an Instagram chatbot in 7 steps: switch to a professional account, connect a chatbot maker, train the AI, set triggers and test. Meta's rules included.",
  tag: "Guide",
  published: "2026-11-13",
  updated: "2026-11-13",
  keywords: [
    "how to make instagram chatbot",
    "how to create instagram chatbot",
    "how to set up instagram chatbot",
    "how to make ai chatbot for instagram",
    "instagram ai chatbot maker",
    "instagram chatbot builder",
    "instagram ai chatbot free",
  ],
  answer:
    "To make an Instagram chatbot, switch your account to a professional (Business or Creator) account, connect it to a chatbot maker that uses Instagram's official messaging API, give the bot your business information, choose what starts a conversation (a DM, a comment keyword or a story reply), test it from a second account and switch it on. You don't write any code. Most of the work is writing down the answers you already give by hand.",
  takeaways: [
    "Instagram has no chatbot builder of its own. You make one with a third-party tool that connects through Meta's official Instagram messaging API.",
    "You need an Instagram professional account (Business or Creator). Switching is free.",
    "A chatbot can only message people who contacted you first: a DM, a story reply, or a comment (one private reply per comment, within 7 days).",
    "After a person's message, the bot can reply for 24 hours. A human agent can reply for up to 7 days.",
    "Meta AI Studio stopped accepting new AI characters on 10 August 2026, so it is no longer a way to build one.",
  ],
  howToName: "How to make an Instagram chatbot",
  sections: [
    {
      id: "what-is-an-instagram-chatbot",
      heading: "What is an Instagram chatbot?",
      blocks: [
        {
          type: "p",
          text: "An Instagram chatbot is software that answers your Instagram Direct messages, comments and story replies for you. It connects to your account through Instagram's messaging API, reads each incoming message and sends a reply in seconds, at any hour.",
        },
        {
          type: "p",
          text: "There are two kinds, and the difference decides how much setup you do.",
        },
        {
          type: "table",
          caption: "Rule-based chatbot vs AI chatbot on Instagram",
          head: ["", "Rule-based chatbot", "AI chatbot"],
          rows: [
            ["How it decides what to say", "Matches a keyword or a button tap to a reply you wrote", "Reads the whole message and writes an answer from your business information"],
            ["Handles a question you didn't plan for", "No, it falls back to a default message", "Usually yes, if the answer is in what you gave it"],
            ["Setup work", "Build a flow for every path", "Add your website, FAQs and prices, then set limits"],
            ["Works well for", "Giveaways, lead magnets, one fixed offer", "Product questions, prices, bookings, support"],
            ["Main risk", "Dead ends when people type freely", "Wrong answers if your information is thin or out of date"],
          ],
        },
        {
          type: "p",
          text: "Most businesses end up with a mix: keyword triggers to start the chat (someone comments **PRICE**) and AI to carry the conversation after that.",
        },
      ],
    },
    {
      id: "what-you-need",
      heading: "What do you need before you start?",
      blocks: [
        {
          type: "p",
          text: "You need four things, and none of them is technical.",
        },
        {
          type: "ul",
          items: [
            "**An Instagram professional account.** Meta's API works with Business and Creator accounts, not personal ones. Switching is free and you can switch back.",
            "**Your answers in writing.** Prices, opening hours, delivery and return rules, booking steps, and the ten questions you answer most often.",
            "**A second Instagram account** for testing, so you can message your own business like a customer would.",
            "**A person to hand over to.** Decide who takes a conversation when the bot can't help, and when they are available.",
          ],
        },
        {
          type: "note",
          title: "Do you need a Facebook Page?",
          text: "Not according to Meta. Its Instagram Platform overview lists a linked Facebook Page as **not required** when a tool connects with Instagram Login, and required only with the older Facebook Login route. Some chatbot makers still use the older route, so they will ask you for a Page.",
        },
      ],
    },
    {
      id: "steps",
      heading: "How do you make an Instagram chatbot? 7 steps",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Switch to a professional account",
              body: "In the Instagram app, open Settings, find **Account type and tools** and choose **Switch to professional account**. Pick Business or Creator. Menu names move between app versions, so search Settings for \"professional\" if you can't see it.",
            },
            {
              title: "Pick a chatbot maker that uses the official API",
              body: "The safe test is how it connects. An official tool sends you to an Instagram or Facebook login screen where you approve messaging permissions. A tool that asks you to type your Instagram password into its own form is not using the official API.",
            },
            {
              title: "Connect your Instagram account",
              body: "Log in through the Instagram screen the tool opens, and approve access to messages and comments. The tool can now receive your incoming messages and answer them.",
            },
            {
              title: "Train the AI on your business",
              body: "Add your website link, FAQs, price list and policies. Then set the tone (friendly, formal, short) and tell the bot what it must never do, such as promise a discount or confirm stock it can't see.",
            },
            {
              title: "Choose what starts a conversation",
              body: "Turn on replies to incoming DMs first. Then add a comment keyword on one post or Reel (for example **LINK**) and replies to story reactions. Each of these counts as the person contacting you, which is what Meta's rules require.",
            },
            {
              title: "Add a human handover and say it's a bot",
              body: "Set a phrase such as \"talk to a person\" that passes the chat to you, and open with one line saying the reply is automated. Meta requires that disclosure where the law does, names California and Germany, and recommends it everywhere.",
            },
            {
              title: "Test from a second account, then go live",
              body: "Send your bot the real questions customers ask, including rude, vague and off-topic ones. Fix the answers that are wrong, switch the bot on, and read the conversations once a week to see what to add.",
            },
          ],
        },
        {
          type: "cta",
          title: "Build it without the flowcharts",
          text: "Instaboti is an Instagram AI chatbot maker: connect your account, add your business information and it answers DMs, comments and story replies. Free to start, no credit card.",
        },
      ],
    },
    {
      id: "rules",
      heading: "What rules does an Instagram chatbot have to follow?",
      blocks: [
        {
          type: "p",
          text: "An Instagram chatbot may only reply to people who contacted the business first, and only inside the time windows Meta sets. These are Meta's published rules as of November 2026.",
        },
        {
          type: "table",
          caption: "Meta's rules for automated Instagram messages",
          head: ["Rule", "What Meta's documentation says"],
          rows: [
            ["Who you can message", "Only a person who has sent your professional account a message first. A business can't start the conversation."],
            ["Standard messaging window", "24 hours after the person's last message for most actions. Promotional content is allowed inside it."],
            ["After an ad click", "Up to 7 days when the first message follows a click on a click-to-Direct ad."],
            ["Comments", "One private reply per comment, within 7 days of the comment. During an Instagram Live, only while the broadcast is running."],
            ["Human agent replies", "A human can answer within 7 days of the person's message using the Human Agent tag. It is for people, not for automated replies."],
            ["Saying it's a bot", "Required where the law requires it, at the start of the conversation. Recommended everywhere as best practice."],
            ["Message size", "A text message can be up to 1,000 bytes. Group chats are not supported."],
          ],
        },
        {
          type: "p",
          text: "A good chatbot maker enforces these for you. It is still worth knowing them, because they explain why a bot can't DM your whole follower list or chase someone who stopped answering two days ago. The details are in [Meta's messaging policy](https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy) and the [Instagram Platform overview](https://developers.facebook.com/docs/instagram-platform/overview).",
        },
      ],
    },
    {
      id: "free",
      heading: "Can you make an Instagram chatbot for free?",
      blocks: [
        {
          type: "p",
          text: "Yes, you can start for free in three ways, and each has a ceiling.",
        },
        {
          type: "ul",
          items: [
            "**Instagram's own tools** cost nothing: an instant reply, an away message and up to four frequently asked questions. They send fixed text, so they can't answer a question you didn't list. See our [auto reply guide with 30 examples](/blog/instagram-auto-reply-message-examples).",
            "**Free plans of flow builders** are small. ManyChat's free plan covers 25 active contacts a month since March 2026. We break that down in [Is ManyChat free?](/blog/is-manychat-free)",
            "**Instaboti** is free to start with no credit card, so you can build and test an AI chatbot before paying anything.",
          ],
        },
        {
          type: "p",
          text: "The real cost of a free chatbot is usually time. A rule-based bot needs a flow for every question, while an AI bot needs your information to be complete and current.",
        },
      ],
    },
    {
      id: "meta-ai",
      heading: "Can you make one with Meta AI or AI Studio?",
      blocks: [
        {
          type: "p",
          text: "Not with AI Studio any more. Meta's newsroom says that from 10 August 2026 people can no longer create new AI characters or edit existing ones in AI Studio. Existing characters and chats stay active. Many guides that rank for \"how to create an AI chatbot on Instagram\" still describe the old steps.",
        },
        {
          type: "p",
          text: "Meta's replacement for businesses is the **Meta Business Agent**, announced on 3 June 2026. Meta says more than one million businesses use it on WhatsApp and Messenger and that it is \"expanding these agents to Instagram\". Meta also says getting started is free and that access will move into its paid subscriptions in the coming months. Check Meta Business Suite to see whether your account has it.",
        },
        {
          type: "p",
          text: "A third-party chatbot maker still gives you things Meta's agent doesn't promise: keyword triggers on specific posts, your own knowledge base, and control over when a human takes over.",
        },
      ],
    },
    {
      id: "code-your-own",
      heading: "Can you code your own Instagram bot?",
      blocks: [
        {
          type: "p",
          text: "Yes, with the Instagram API, but it is a real software project. You register a Meta app, request the `instagram_business_basic` and `instagram_business_manage_messages` permissions, receive messages through webhooks and send replies through the Send API.",
        },
        {
          type: "p",
          text: "To serve accounts you don't own, Meta requires Advanced Access, which means App Review and Business Verification. Meta also limits how fast you can send: 100 calls a second for text messages and 750 private replies to comments an hour, per professional account.",
        },
        {
          type: "note",
          title: "Avoid password-based bots",
          text: "Python scripts and browser bots that log in with your username and password are not the official API. Instagram's terms forbid automated access without its permission, and accounts that use them can be restricted. Everything in this guide uses the official route.",
        },
      ],
    },
    {
      id: "mistakes",
      heading: "What are the common mistakes?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Launching with thin information.** If the price list is missing, an AI bot will either refuse or guess. Give it the facts before you switch it on.",
            "**No way to reach a person.** People forgive a bot that hands over quickly. They don't forgive a loop.",
            "**Pretending the bot is human.** It breaks Meta's rule in some places, and customers notice anyway.",
            "**Using a common word as a comment keyword.** \"Yes\" or \"wow\" will fire the bot on comments that weren't asking for anything. Pick a word people only type on purpose.",
            "**Never reading the chats.** The questions your bot couldn't answer are a free list of what to add next.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need to know how to code to make an Instagram chatbot?",
      a: "No. A chatbot maker handles the connection to Instagram's API. You log in, approve the permissions and type your business information into a form.",
    },
    {
      q: "How long does it take to make an Instagram chatbot?",
      a: "Connecting the account takes a few minutes. The time goes into writing your prices, policies and common answers, and into testing. A bot with complete information on day one saves you fixing it later.",
    },
    {
      q: "Can an Instagram chatbot message people first?",
      a: "No. Meta's API only lets a business message someone after that person has sent a message, replied to a story or commented. A comment allows one private reply within 7 days.",
    },
    {
      q: "Can an Instagram chatbot reply to comments?",
      a: "Yes. It can post a public reply under the comment and send one private message to the commenter. This is called comment-to-DM, and our [comment-to-DM guide](/blog/instagram-comment-to-dm-automation) covers the setup.",
    },
    {
      q: "Is it safe to use a chatbot on my Instagram account?",
      a: "Automation through Instagram's official messaging API, inside Meta's messaging rules, is a supported use. The tools to avoid are the ones that ask for your Instagram password or send messages to people who never contacted you.",
    },
    {
      q: "What is the difference between an Instagram chatbot and an Instagram AI agent?",
      a: "They overlap. \"Chatbot\" usually means fixed keyword flows, and \"AI agent\" means software that understands free text and can take actions such as capturing a lead or booking a slot. An AI chatbot maker like Instaboti builds the second kind.",
    },
  ],
  sources: [
    { label: "Meta: Instagram Platform overview (account types, login options, rate limits)", url: "https://developers.facebook.com/docs/instagram-platform/overview" },
    { label: "Meta: Messenger Platform and IG Messaging API policy", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Instagram messaging API with Instagram Login", url: "https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
    { label: "Meta newsroom: AI Studio update of 10 August 2026", url: "https://about.fb.com/news/2024/07/create-your-own-custom-ai-with-ai-studio/" },
    { label: "Meta for Business: Introducing Meta Business Agent (3 June 2026)", url: "https://www.facebook.com/business/news/conversations-2026-introducing-meta-business-agent" },
  ],
  related: ["instagram-dm-automation", "instagram-comment-to-dm-automation"],
};
