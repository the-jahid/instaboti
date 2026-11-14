import type { Post } from "@/lib/blog";

export const autoReplyExamples: Post = {
  slug: "instagram-auto-reply-message-examples",
  title: "Instagram Auto Reply: How to Set It Up + 30 Message Examples",
  metaTitle: "Instagram Auto Reply: Setup + 30 Message Examples",
  description:
    "Yes, Instagram has free auto reply. How to set up instant replies, away messages and FAQs, plus 30 auto reply message examples you can copy for your business.",
  tag: "Templates",
  published: "2026-11-13",
  updated: "2026-11-13",
  keywords: [
    "instagram auto reply",
    "instagram auto reply message example",
    "instagram auto reply message free",
    "is there auto reply on instagram",
    "how to set auto reply on instagram",
    "instagram away message",
    "instagram welcome message",
  ],
  answer:
    "Yes, Instagram has auto reply, and it is free for professional accounts. You get an instant reply to a person's first message, an away message for the hours you are closed, up to four frequently asked questions with fixed answers, and keyword replies. They are set up in Meta Business Suite and the Instagram app. All of them send the same fixed text to everyone, so for answers that fit what each person actually asks you need an AI chatbot connected through Instagram's messaging API.",
  takeaways: [
    "Instagram's built-in auto replies are free and need a professional (Business or Creator) account.",
    "Instant reply answers a first message. Away message covers closed hours. FAQs show up to four tappable questions.",
    "Keyword replies in Meta Business Suite allow up to five keywords per response and are set up on desktop.",
    "Saved replies are not automatic. They are shortcuts you insert and send yourself.",
    "A good auto reply says it is automated, says when a person will answer, and asks one clear question.",
  ],
  sections: [
    {
      id: "is-there-auto-reply-on-instagram",
      heading: "Is there auto reply on Instagram?",
      blocks: [
        {
          type: "p",
          text: "Yes. Instagram professional accounts have five built-in reply tools, and four of them send without you touching the phone.",
        },
        {
          type: "table",
          caption: "Instagram's free built-in reply tools",
          head: ["Tool", "What it does", "Where you set it", "Sends by itself?"],
          rows: [
            ["Instant reply", "Answers the first message a person sends you", "Meta Business Suite, Inbox, Automations", "Yes"],
            ["Away message", "Replies during the hours you mark as unavailable", "Meta Business Suite, Inbox, Automations", "Yes"],
            ["Frequently asked questions", "Shows up to four questions a person can tap, each with your saved answer", "Instagram app settings", "Yes, when tapped"],
            ["Custom keywords", "Replies when a message contains a keyword. Up to five keywords per response.", "Meta Business Suite on desktop", "Yes"],
            ["Saved replies", "Inserts a saved text when you type its shortcut", "Instagram app settings", "No, you send it"],
          ],
        },
        {
          type: "note",
          title: "Using Meta's Business Agent?",
          text: "Meta is expanding its AI Business Agent to Instagram. At least one 2026 guide reports that switching it on pauses instant replies and away messages, so check your automations after enabling it.",
        },
      ],
    },
    {
      id: "how-to-set-auto-reply",
      heading: "How do you set auto reply on Instagram?",
      blocks: [
        {
          type: "p",
          text: "You set automatic replies in Meta Business Suite, which is free and linked to your Instagram professional account.",
        },
        {
          type: "steps",
          items: [
            { title: "Switch to a professional account", body: "In the Instagram app, open Settings and choose Business or Creator under the account type options. Auto replies are not available on personal accounts." },
            { title: "Open Meta Business Suite", body: "Go to business.facebook.com on a computer, or open the Meta Business Suite app, and connect your Instagram account if it isn't connected yet." },
            { title: "Go to Inbox, then Automations", body: "This is where instant reply, away message and keyword replies live. Menu labels change from time to time, so look for \"Automations\" inside the Inbox." },
            { title: "Choose a reply type and select Instagram", body: "Pick Instant reply or Away message, tick Instagram as the channel and, for an away message, set the hours you are unavailable." },
            { title: "Write the message and save", body: "Keep it short, say when a person will reply and ask one question. Then message your account from a second profile to see it arrive." },
          ],
        },
        {
          type: "p",
          text: "For frequently asked questions, open Settings in the Instagram app, go to your business tools and look for **Frequently asked questions**. Add up to four questions with their answers and switch on the option to show them in chats.",
        },
      ],
    },
    {
      id: "examples",
      heading: "30 Instagram auto reply message examples",
      blocks: [
        {
          type: "p",
          text: "Copy any of these and replace the parts in [brackets]. Each one is short enough for Instagram's built-in tools and works as a starting point for a chatbot.",
        },
        { type: "h3", text: "Welcome and instant replies" },
        {
          type: "examples",
          items: [
            { label: "1. Simple welcome", text: "Hi, thanks for messaging [business name]! This is an automatic reply. A member of our team will answer you within [2 hours]. What can we help you with?" },
            { label: "2. Welcome with options", text: "Hello and welcome to [business name]. Are you asking about prices, an order, or a booking? Reply with one word and we'll point you the right way." },
            { label: "3. Shop welcome", text: "Thanks for getting in touch! You can see everything in stock at [link]. If you have a question about size, delivery or returns, type it here and we'll reply shortly." },
            { label: "4. Service business welcome", text: "Hi! Thanks for contacting [business name]. To give you a quick quote, tell us what you need and where you are based. We reply to every message on the same day." },
            { label: "5. Creator welcome", text: "Hey, thanks for the message! I read everything but can't always reply right away. For collaborations please email [email]. For the free guide, reply GUIDE." },
          ],
        },
        { type: "h3", text: "Away and out-of-hours messages" },
        {
          type: "examples",
          items: [
            { label: "6. Closed for the day", text: "Thanks for your message. We're closed right now and open again at [9:00] tomorrow. Leave your question here and we'll answer first thing." },
            { label: "7. Weekend", text: "Hi! Our team is away for the weekend and back on Monday at [9:00]. For urgent order problems, email [email]. Otherwise we'll reply here on Monday morning." },
            { label: "8. Lunch break", text: "We've stepped away for a short break and will be back by [14:00]. Send your question now and you'll be first in line." },
            { label: "9. Different time zone", text: "Thanks for writing! We're based in [city], so it's outside working hours here. We answer messages between [9:00 and 18:00, local time]." },
            { label: "10. Away with self-service", text: "We're offline at the moment. In the meantime: prices are at [link], delivery times at [link], and you can book at [link]. We'll reply to anything else when we're back." },
          ],
        },
        { type: "h3", text: "Price questions" },
        {
          type: "examples",
          items: [
            { label: "11. Price list", text: "Thanks for asking! Our full price list is here: [link]. Tell us which item or service you're interested in and we'll confirm the exact price." },
            { label: "12. Price depends on details", text: "The price depends on [size / quantity / location]. Send us those details and we'll give you an exact quote, usually within [1 hour]." },
            { label: "13. Starting price", text: "Our [service] starts from [price]. The final price depends on what you need. Would you like a quick quote? Tell us [detail 1] and [detail 2]." },
          ],
        },
        { type: "h3", text: "Delivery and returns" },
        {
          type: "examples",
          items: [
            { label: "14. Delivery times", text: "We deliver in [2 to 4 working days] within [country]. Delivery costs [price] and is free on orders over [amount]. Where should we send yours?" },
            { label: "15. Order status", text: "To check your order, send us your order number or the email you used at checkout. We'll look it up and reply with the status." },
            { label: "16. Returns", text: "You can return any unused item within [14 days]. Start here: [link]. If something arrived damaged, send us a photo and we'll sort it out quickly." },
          ],
        },
        { type: "h3", text: "Bookings and appointments" },
        {
          type: "examples",
          items: [
            { label: "17. Booking link", text: "You can book online in under a minute here: [link]. If you can't find a time that suits you, tell us the day you prefer and we'll check." },
            { label: "18. Booking by message", text: "Happy to book you in! Which service would you like, and which day and time work for you? We'll confirm as soon as we check the calendar." },
            { label: "19. Reschedule or cancel", text: "No problem. To move or cancel an appointment, send your name and the current booking time. Changes are free up to [24 hours] before." },
          ],
        },
        { type: "h3", text: "Replies to comments (comment-to-DM)" },
        {
          type: "examples",
          items: [
            { label: "20. Link request", text: "Hi [name], thanks for your comment! Here's the link you asked for: [link]. Want to know about sizes or delivery? Just reply here." },
            { label: "21. Lead magnet", text: "Here's your free [guide name]: [link]. Reply YES if you'd like the checklist that goes with it." },
            { label: "22. Discount code", text: "Thanks for commenting! Your code is [CODE] for [10%] off until [date]. Use it at [link]. Any question before you order? Ask here." },
          ],
        },
        { type: "h3", text: "Story replies" },
        {
          type: "examples",
          items: [
            { label: "23. Reaction to a product story", text: "Glad you liked it! That's our [product], [price]. Would you like the link, or do you have a question about it?" },
            { label: "24. Reply to a behind-the-scenes story", text: "Thanks for watching! We post new [products / classes / dishes] every [day]. Want the link to this week's [menu / collection]?" },
          ],
        },
        { type: "h3", text: "Collecting contact details" },
        {
          type: "examples",
          items: [
            { label: "25. Ask for an email", text: "We can send the full details by email. What's the best address for you? We'll only use it for this request." },
            { label: "26. Ask for a phone number", text: "Would you like a call back? Send your phone number and a good time to reach you, and [name] from our team will call." },
          ],
        },
        { type: "h3", text: "Handing over to a person" },
        {
          type: "examples",
          items: [
            { label: "27. Bot to human", text: "That's a question for our team. I've passed your message on, and a person will reply here within [2 hours]." },
            { label: "28. Complaint", text: "I'm sorry about that. I've flagged your message as urgent and [name] will reply personally today. Please send your order number so we can act faster." },
          ],
        },
        { type: "h3", text: "Holidays and busy periods" },
        {
          type: "examples",
          items: [
            { label: "29. Holiday closure", text: "We're closed from [date] to [date] for the holidays. Orders placed now ship on [date]. Messages will be answered from [date]." },
            { label: "30. Sale or launch rush", text: "We're getting a lot of messages during the sale, so replies are slower than usual. We'll answer you within [24 hours]. Fastest answers: [FAQ link]." },
          ],
        },
      ],
    },
    {
      id: "what-makes-a-good-auto-reply",
      heading: "What makes a good Instagram auto reply?",
      blocks: [
        {
          type: "ul",
          items: [
            "**It says it's automatic.** Meta requires automated chats to disclose this where the law does, and recommends it everywhere. One short line is enough.",
            "**It gives a time.** \"We'll reply within 2 hours\" is better than \"we'll get back to you soon\".",
            "**It asks one question.** A single clear question gets an answer. Three questions get silence.",
            "**It offers a way out.** A link to prices or an FAQ lets people help themselves while they wait.",
            "**It is short.** Instagram's API caps a text message at 1,000 bytes. Two or three sentences read better on a phone anyway.",
          ],
        },
      ],
    },
    {
      id: "limits-of-built-in-auto-reply",
      heading: "Where do Instagram's built-in auto replies stop?",
      blocks: [
        {
          type: "p",
          text: "Built-in auto replies send the same text to everyone. That is fine for \"we're closed\" and falls short as soon as people ask real questions.",
        },
        {
          type: "table",
          caption: "Built-in auto reply vs an AI chatbot",
          head: ["", "Instagram's built-in replies", "AI chatbot (for example Instaboti)"],
          rows: [
            ["Answers a question you didn't list", "No", "Yes, from your website, FAQs and price list"],
            ["Follows a conversation over several messages", "No", "Yes"],
            ["Number of topics", "Four FAQs, plus keyword replies", "As many as your information covers"],
            ["Replies in the customer's language", "Only the text you wrote", "Yes"],
            ["Cost", "Free", "Free to start"],
            ["Setup", "A few minutes", "Connect the account and add your information"],
          ],
        },
        {
          type: "p",
          text: "A sensible path is to start with an instant reply and an away message today, and move to a chatbot when you notice you are still typing the same answers by hand. [How to make an Instagram chatbot](/blog/how-to-make-instagram-chatbot) covers that step.",
        },
        {
          type: "cta",
          title: "Let AI write the reply that fits",
          text: "Instaboti reads each Instagram message and answers from your own business information, instead of sending one fixed text. Free to start, no credit card.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is Instagram auto reply free?",
      a: "Yes. Instant reply, away message, frequently asked questions and keyword replies are free tools from Meta. You need an Instagram professional account, which is also free.",
    },
    {
      q: "Can I set an auto reply on a personal Instagram account?",
      a: "No. The automatic reply tools are for professional accounts, meaning Business or Creator. You can switch in the Instagram app settings at no cost and switch back later.",
    },
    {
      q: "What is the difference between saved replies and auto reply?",
      a: "A saved reply is a shortcut: you type a short code in a chat, the saved text appears and you press send. An auto reply sends by itself when someone messages you.",
    },
    {
      q: "Can Instagram auto reply answer comments too?",
      a: "Instant replies and away messages only cover direct messages. Replying to comments with a private message is called comment-to-DM and needs a tool connected to Instagram's API. See our [comment-to-DM guide](/blog/instagram-comment-to-dm-automation).",
    },
    {
      q: "How long can an Instagram auto reply be?",
      a: "Instagram's messaging API allows a text message of up to 1,000 bytes, which is roughly 1,000 plain English characters and fewer with emoji or other scripts. In practice, two or three sentences work best.",
    },
    {
      q: "How do I make Instagram reply with AI instead of a fixed message?",
      a: "Connect your professional account to an AI chatbot maker such as Instaboti, add your website, FAQs and prices, and switch it on. The AI then writes a reply to each message from that information.",
    },
  ],
  sources: [
    { label: "Meta Business Help Centre: automated responses in Meta Business Suite Inbox", url: "https://www.facebook.com/business/help/395965998733706" },
    { label: "Instagram Help Centre: set up frequently asked questions on chats", url: "https://help.instagram.com/4153704678000867/" },
    { label: "Meta: Messenger Platform and IG Messaging API policy (disclosure of automated chats)", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Instagram messaging API with Instagram Login (message size)", url: "https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api" },
    { label: "Meta for Business: Introducing Meta Business Agent (3 June 2026)", url: "https://www.facebook.com/business/news/conversations-2026-introducing-meta-business-agent" },
  ],
  related: ["instagram-comment-to-dm-automation", "how-to-make-instagram-chatbot"],
};
