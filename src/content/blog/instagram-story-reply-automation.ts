import type { Post } from "@/lib/blog";

export const storyReplyAutomation: Post = {
  slug: "instagram-story-reply-automation",
  title: "Instagram Story Reply Automation: Auto-Reply to Story Replies and Mentions",
  metaTitle: "Instagram Story Reply Automation & Mention Auto Reply",
  description:
    "How to auto-reply to Instagram story replies and story mentions, the rules Meta sets, 12 story reply messages to copy, and story ideas that turn replies into leads.",
  tag: "Guide",
  published: "2026-12-07",
  updated: "2026-12-07",
  keywords: [
    "instagram story reply automation",
    "instagram story mention auto reply",
    "auto reply to story mentions",
    "instagram story reply bot",
    "auto dm story reply instagram",
    "story reply keyword instagram",
  ],
  answer:
    "Instagram story reply automation sends an automatic DM when someone replies to your Story or mentions your account in theirs. Story replies arrive as normal DMs, so any chatbot connected through Meta's official API can answer them within the 24-hour window. Story mentions arrive as a separate notification, but only when the account that mentioned you is public. To set it up, connect a tool such as Instaboti, turn on story replies, add a keyword or let the AI answer, and test from a second account.",
  takeaways: [
    "A story reply is a DM that points to a Story, so the normal 24-hour messaging window applies.",
    "Story mentions only reach your tool when the person who mentioned you has a public account.",
    "Meta's webhook doesn't deliver story replies that are only a GIF or a sticker.",
    "Meta says tools may keep a story's link but must not store the story's media on their servers.",
    "The best story automation starts with a prompt in the Story itself: \"Reply PRICE and I'll send it\".",
  ],
  sections: [
    {
      id: "how-it-works",
      heading: "How does Instagram story reply automation work?",
      blocks: [
        {
          type: "p",
          text: "There are two different events, and Instagram sends them to your tool in different ways.",
        },
        {
          type: "table",
          caption: "Story replies vs story mentions in Meta's API",
          head: ["", "Story reply", "Story mention"],
          rows: [
            ["What the person does", "Types a reply to one of your Stories", "Tags your account in their own Story"],
            ["How it reaches your tool", "As a DM that includes a link to your Story", "As a mention notification with a link to their Story"],
            ["Who triggers it", "Anyone who can see your Story", "Only public accounts; mentions from private accounts aren't delivered"],
            ["Can you reply automatically?", "Yes, within 24 hours", "Yes, by DM, within 24 hours"],
            ["Not supported", "Replies that are only a GIF or sticker", "Storing the story's photo or video"],
          ],
        },
        {
          type: "p",
          text: "Stories disappear after 24 hours, and so does the easy context. Answering a story reply in minutes, while the person still remembers what they saw, is the main reason to automate it.",
        },
      ],
    },
    {
      id: "set-up",
      heading: "How do you set up story reply automation?",
      blocks: [
        {
          type: "steps",
          items: [
            { title: "Use a professional account", body: "Story automation needs an Instagram Business or Creator account. Switching is free in the app settings." },
            { title: "Connect an official tool", body: "Log in to a tool such as Instaboti on Instagram's own approval screen and allow it to manage messages." },
            { title: "Turn on story replies", body: "Choose whether every story reply gets an answer or only replies with a keyword such as PRICE, LINK or BOOK." },
            { title: "Write the reply or let AI answer", body: "For a keyword, write the message and the link it should send. With an AI chatbot, make sure your information covers what the Story shows, such as the product, price and availability." },
            { title: "Add a mention thank-you", body: "Write a short DM for people who mention you, and decide who on your team will reshare good mentions from the app." },
            { title: "Test from a second account", body: "Reply to a live Story with the keyword and with a normal question, mention your account from a public profile, and check every reply." },
          ],
        },
      ],
    },
    {
      id: "story-ideas",
      heading: "Which Stories turn replies into leads?",
      blocks: [
        {
          type: "p",
          text: "Automation answers replies; the Story has to ask for them. Put the instruction in the Story as text, because many people watch without sound.",
        },
        {
          type: "table",
          caption: "Story prompts that work with automation",
          head: ["Story", "Text on the Story", "What the automation sends"],
          rows: [
            ["New product", "Reply PRICE for price and sizes", "Price, sizes in stock, product link"],
            ["Restock or limited drop", "Reply WAITLIST to get first access", "Confirmation, then asks for email"],
            ["Before and after", "Reply BOOK for this treatment", "Price range, booking link"],
            ["Free guide or checklist", "Reply GUIDE and I'll send it", "The guide link and one follow-up question"],
            ["Listing or property", "Reply INFO for details", "Price, viewing times, asks for budget"],
            ["Behind the scenes", "Questions? Reply and we'll answer", "AI answers from your information"],
          ],
        },
      ],
    },
    {
      id: "messages",
      heading: "Story reply messages you can copy",
      blocks: [
        {
          type: "p",
          text: "Replace the parts in [brackets]. Keep each under 1,000 bytes, which is Meta's limit for one text message.",
        },
        {
          type: "examples",
          items: [
            { label: "1. Price keyword", text: "Here you go! [Product] is [price]. Sizes in stock: [sizes]. Shop it here: [link]. Want help picking a size?" },
            { label: "2. Booking keyword", text: "Thanks for asking! [Service] starts at [price] and takes about [time]. Book your slot here: [link]. Any questions before you book?" },
            { label: "3. Guide keyword", text: "Here's your free [guide name]: [link]. Quick question so I can send the right next tip: are you [option A] or [option B]?" },
            { label: "4. Waitlist", text: "You're on the list for [product]! What's the best email to send early access to?" },
            { label: "5. General question", text: "Thanks for replying to our Story! What would you like to know? I can help with prices, sizes, delivery or booking." },
            { label: "6. Emoji-only reply", text: "Glad you liked it! 😊 If you want details on [what was in the Story], just reply INFO." },
            { label: "7. Sold out", text: "That one sold out fast! I can let you know when it's back. Want a message here when it restocks?" },
            { label: "8. Event or launch", text: "You're in! [Event] is on [date] at [time]. Here's the link: [link]. Want a reminder the day before?" },
            { label: "9. Mention thank-you", text: "Thank you so much for the mention! 💛 We love seeing [product/our place] in your Stories. Can we share it on ours?" },
            { label: "10. Mention from a customer with an issue", text: "Thanks for tagging us. Sorry this wasn't right. Could you tell us your order number? A member of our team will sort it out." },
            { label: "11. Real estate listing", text: "This one is [price], [beds] beds in [area]. Viewings: [times]. Shall I book one? What's your budget range?" },
            { label: "12. After hours", text: "Thanks for your reply! We're closed right now, but here's what you need: [link]. Our team will follow up in the morning if you have more questions." },
          ],
        },
      ],
    },
    {
      id: "mentions",
      heading: "What should you do with story mentions?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Thank them by DM,** automatically, within minutes. A mention is often a happy customer showing off a purchase.",
            "**Reshare the best ones from the app.** Resharing someone's Story to your own is done in Instagram; automation tools don't do it for you.",
            "**Ask before you reuse.** If you want to use their photo in a post or ad, ask in the DM and keep their answer.",
            "**Catch complaints early.** Not every mention is praise. Route mentions with words like \"broken\", \"late\" or \"refund\" to a person.",
            "**Don't save their media.** Meta's rules allow a tool to keep the story's link but not to store the media itself.",
          ],
        },
      ],
    },
    {
      id: "with-instaboti",
      heading: "How does Instaboti handle story replies?",
      blocks: [
        {
          type: "p",
          text: "Instaboti answers story replies and mentions through Meta's official API. Keyword replies send the message and link you wrote. Other replies go to the AI agent, which answers from your website, FAQs and price list in the language the person writes in, and hands the chat to your team when it needs a person. You can turn the AI off for any single conversation.",
        },
        {
          type: "cta",
          title: "Answer every story reply while it's still fresh",
          text: "Connect your Instagram account, add your business information and switch on story replies. Free to start, no credit card.",
        },
      ],
    },
  ],
  howToName: "How to set up Instagram story reply automation",
  faqs: [
    {
      q: "Can you auto-reply to Instagram story replies?",
      a: "Yes. Story replies arrive as DMs, so a chatbot connected through Meta's official API can answer them automatically within 24 hours of the person's reply.",
    },
    {
      q: "Can you auto-reply to Instagram story mentions?",
      a: "Yes, by DM, when the account that mentioned you is public. Meta doesn't deliver mentions from private accounts to third-party tools.",
    },
    {
      q: "Why isn't my story reply automation working?",
      a: "Common causes: the reply was only a GIF or sticker, which Meta's webhook doesn't deliver; the mention came from a private account; more than 24 hours have passed; or the tool lacks permission to manage messages.",
    },
    {
      q: "Can I automatically repost Stories I'm mentioned in?",
      a: "Resharing a mention to your own Story is done in the Instagram app. Automation tools can thank the person by DM and alert your team.",
    },
    {
      q: "Does story reply automation work on personal accounts?",
      a: "No. It needs an Instagram professional account, Business or Creator. Switching is free.",
    },
    {
      q: "How is a story reply different from comment-to-DM?",
      a: "A story reply is already a DM, so you can reply as many times as needed within 24 hours. A comment allows one private reply, within 7 days, until the person answers.",
    },
  ],
  sources: [
    { label: "Meta: Story mentions (Instagram messaging)", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/story-mention" },
    { label: "Meta: Webhooks for Instagram messaging", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/webhooks" },
    { label: "Meta: Instagram Platform webhook notification examples", url: "https://developers.facebook.com/docs/instagram-platform/webhooks/examples/" },
    { label: "Meta: Messenger Platform and IG Messaging API policy", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
  ],
  related: ["instagram-comment-to-dm-automation", "instagram-auto-reply-message-examples"],
};
