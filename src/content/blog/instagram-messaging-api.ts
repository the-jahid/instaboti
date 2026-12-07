import type { Post } from "@/lib/blog";

export const instagramMessagingApi: Post = {
  slug: "instagram-messaging-api",
  title: "Instagram Messaging API: How the Instagram DM API Works in 2026",
  metaTitle: "Instagram Messaging API (DM API) Explained for 2026",
  description:
    "A plain guide to the Instagram messaging API: the two login types, permissions, webhooks, the send endpoint, messaging windows, rate limits, App Review, and when to build vs buy.",
  tag: "Explainer",
  published: "2026-12-07",
  updated: "2026-12-07",
  keywords: [
    "instagram messaging api",
    "instagram dm api",
    "instagram direct message api",
    "instagram messaging api tutorial",
    "instagram chatbot api",
    "instagram api with instagram login",
  ],
  answer:
    "The Instagram messaging API is Meta's official way for an app to receive and send Instagram Direct messages for a professional (Business or Creator) account. Messages arrive at your server through webhooks, and you reply with a POST to the account's /messages endpoint. You can use it through the Instagram API with Instagram Login, which needs no Facebook Page, or with Facebook Login through a linked Page. It only lets you reply to people who contacted the account, within 24 hours of their last message, and Meta limits sends to 100 text messages a second.",
  takeaways: [
    "Two setups: Instagram API with Instagram Login (no Facebook Page) and Instagram API with Facebook Login (via a Page).",
    "Messaging permissions with Instagram Login: instagram_business_basic and instagram_business_manage_messages.",
    "Meta pushes each new message to your webhook; you reply with POST /<IG_ID>/messages.",
    "Business-initiated cold messages aren't possible. Replies are allowed for 24 hours, 7 days for a human with the Human Agent tag.",
    "The old Instagram Basic Display API was shut down on 4 December 2024; it never supported messaging.",
  ],
  sections: [
    {
      id: "what-it-is",
      heading: "What is the Instagram messaging API?",
      blocks: [
        {
          type: "p",
          text: "It is the part of Meta's Instagram Platform that handles Direct messages. Every legitimate Instagram chatbot, inbox tool and comment-to-DM tool uses it, including ManyChat, Instaboti and Meta Business Suite's own automations. It is free to use; Meta doesn't charge per Instagram message.",
        },
        {
          type: "table",
          caption: "What the Instagram messaging API can and can't do (December 2026)",
          head: ["Can", "Can't"],
          rows: [
            ["Receive DMs, story replies and story mentions through webhooks", "Message people who never contacted the account"],
            ["Send text, images, video and audio replies", "Work with personal Instagram accounts"],
            ["Send one private reply to a comment", "Send more than one private reply per comment before the person answers"],
            ["Let a human reply for 7 days with the Human Agent tag", "Use the Human Agent tag for automated replies"],
            ["Read conversation history", "Join group chats"],
          ],
        },
      ],
    },
    {
      id: "login-types",
      heading: "Instagram Login or Facebook Login: which should you use?",
      blocks: [
        {
          type: "table",
          caption: "The two ways to use the Instagram messaging API",
          head: ["", "Instagram API with Instagram Login", "Instagram API with Facebook Login"],
          rows: [
            ["User logs in with", "Their Instagram professional account", "Their Facebook account, choosing a Page"],
            ["Facebook Page needed", "No", "Yes, linked to the Instagram account"],
            ["Host for API calls", "graph.instagram.com", "graph.facebook.com"],
            ["Messaging permissions", "instagram_business_basic, instagram_business_manage_messages", "instagram_basic, instagram_manage_messages, plus Page permissions such as pages_manage_metadata"],
            ["Good for", "Most new chatbots and DM tools", "Apps that already manage Facebook Pages and ads"],
          ],
        },
        {
          type: "p",
          text: "Meta renamed the Instagram Login scopes; the old business_basic and business_manage_messages values were deprecated on 27 January 2025. Code copied from older tutorials may still use them.",
        },
      ],
    },
    {
      id: "how-it-works",
      heading: "How does sending and receiving a DM work?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "The account connects your app", body: "The business approves your app on Instagram's login screen and grants the messaging permissions. Your app receives an access token for that account." },
            { title: "You subscribe to webhooks", body: "Your server proves it owns the webhook URL by echoing Meta's hub.challenge value, then subscribes to fields such as messages (and comments for comment-to-DM)." },
            { title: "A customer sends a DM", body: "Meta POSTs a JSON event to your webhook with the sender's Instagram-scoped ID (IGSID), the message text or attachment, and a timestamp. Story replies include a reference to the Story." },
            { title: "You decide the reply", body: "Your code, a flow or an AI model writes the answer. Skip events marked as echoes, which are your own outgoing messages." },
            { title: "You send it", body: "POST to graph.instagram.com/<version>/<IG_ID>/messages with the recipient's IGSID and a message object, authorised with the access token." },
          ],
        },
        {
          type: "p",
          text: "A minimal text reply body looks like this: `{\"recipient\":{\"id\":\"<IGSID>\"},\"message\":{\"text\":\"Hi! Yes, we have it in size M.\"}}`. Check the current Graph API version in Meta's docs; templates in the wild use versions from v19 to v25.",
        },
      ],
    },
    {
      id: "rules",
      heading: "What are the messaging rules and limits?",
      blocks: [
        {
          type: "table",
          caption: "Instagram messaging API rules and limits, per professional account",
          head: ["Rule or limit", "Value"],
          rows: [
            ["Standard messaging window", "24 hours after the person's last message"],
            ["After a click-to-Direct ad", "Up to 7 days"],
            ["Human Agent tag", "A person can reply up to 7 days after the last message"],
            ["Private replies to comments", "One per comment, within 7 days; on a Live, only during the broadcast"],
            ["Send API, text", "100 calls a second"],
            ["Send API, audio or video", "10 calls a second"],
            ["Conversations API", "2 calls a second"],
            ["Private replies on posts and Reels", "750 calls an hour"],
            ["Text message size", "1,000 bytes"],
          ],
        },
        {
          type: "p",
          text: "Our [Instagram DM limits explainer](/blog/instagram-dm-limit) turns these numbers into examples, such as how long 3,000 comment replies take.",
        },
      ],
    },
    {
      id: "access",
      heading: "Do you need App Review for the Instagram messaging API?",
      blocks: [
        {
          type: "p",
          text: "Only to serve accounts that aren't part of your app. With Standard Access, an app in development works with accounts that have a role on the app, which is enough to build and test, or to run a bot for your own business. To let other businesses connect, Meta requires Advanced Access, which means App Review for each permission and Business Verification of your company.",
        },
        {
          type: "ul",
          items: [
            "**App Review** asks for a screencast of each permission in use and a public privacy policy.",
            "**Business Verification** confirms your legal business name and address.",
            "**Data rules** apply: for example, a tool may keep a story mention's link but must not store the story's media.",
          ],
        },
      ],
    },
    {
      id: "features",
      heading: "Which messaging features does the API support?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Text and media messages:** text, images, video and audio, plus sharing your posts.",
            "**Quick replies and ice breakers:** tappable suggested answers and starter questions shown in a new chat.",
            "**Generic templates:** cards with an image, title and buttons.",
            "**Private replies:** one DM to a person who commented on a post, Reel, ad or Live.",
            "**Story replies and story mentions:** delivered through webhooks; mentions only from public accounts.",
            "**Reactions, read receipts and typing indicators** for a more natural chat.",
            "**Handover between apps,** so a bot and a human inbox can share one account.",
          ],
        },
      ],
    },
    {
      id: "build-or-buy",
      heading: "Should you build on the API or use a tool?",
      blocks: [
        {
          type: "table",
          caption: "Building on the Instagram messaging API vs using a chatbot tool",
          head: ["", "Build it", "Use a tool such as Instaboti"],
          rows: [
            ["Up and running", "Days to weeks", "Minutes"],
            ["App Review and Business Verification", "You", "Done by the tool"],
            ["Webhooks, retries, rate limits, 1,000-byte splits", "You build them", "Built in"],
            ["Conversation memory and handover", "You build them", "Built in"],
            ["Control over every detail", "Full", "Within the tool's settings"],
            ["Running costs", "Hosting, AI tokens, your time", "The tool's plan"],
          ],
        },
        {
          type: "p",
          text: "Build when Instagram messaging is part of your own product or you have unusual requirements. For answering your business's DMs, a tool is faster. If you want to try the middle path, see [How to connect ChatGPT to Instagram](/blog/connect-chatgpt-to-instagram) for an n8n setup.",
        },
        {
          type: "cta",
          title: "Skip the API work",
          text: "Instaboti is built on Meta's official Instagram API and answers DMs, comments and story replies with AI trained on your business. Free to start, no credit card.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does Instagram have a DM API?",
      a: "Yes. Meta's Instagram messaging API lets apps receive and send Direct messages for Instagram professional accounts, through webhooks and a /messages endpoint.",
    },
    {
      q: "Is the Instagram messaging API free?",
      a: "Yes. Meta doesn't charge per message on Instagram. Your costs are hosting, any AI model you call and the time to build and maintain it.",
    },
    {
      q: "Can I use the Instagram API with a personal account?",
      a: "No. The messaging API works only with professional accounts, Business or Creator. Switching a personal account to professional is free.",
    },
    {
      q: "Do I need a Facebook Page for the Instagram messaging API?",
      a: "Not with the Instagram API with Instagram Login. The Facebook Login version needs the Instagram account linked to a Facebook Page.",
    },
    {
      q: "Can the Instagram API send DMs to people who don't follow me?",
      a: "It can reply to anyone who contacted you first, follower or not. It can't start a conversation with someone who never messaged, commented or replied to your Story.",
    },
    {
      q: "What happened to the Instagram Basic Display API?",
      a: "Meta shut it down on 4 December 2024; requests now return errors. It only read profile and media data and never supported messaging. Use the Instagram API instead.",
    },
  ],
  sources: [
    { label: "Meta: Instagram API with Instagram Login", url: "https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-instagram-login" },
    { label: "Meta: Send messages (Instagram API with Instagram Login)", url: "https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api" },
    { label: "Meta: Webhooks for Instagram messaging", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/webhooks" },
    { label: "Meta: Instagram Platform overview (access levels, rate limits)", url: "https://developers.facebook.com/docs/instagram-platform/overview" },
    { label: "Meta: Changelog for Instagram Platform (Basic Display shutdown, scope rename)", url: "https://developers.facebook.com/docs/instagram-platform/changelog" },
    { label: "Meta: Messenger Platform and IG Messaging API policy", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
  ],
  related: ["connect-chatgpt-to-instagram", "instagram-dm-limit"],
};
