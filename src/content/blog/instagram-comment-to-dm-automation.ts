import type { Post } from "@/lib/blog";

export const commentToDm: Post = {
  slug: "instagram-comment-to-dm-automation",
  title: "Instagram Comment-to-DM Automation: How to Auto DM People Who Comment",
  metaTitle: "Instagram Comment-to-DM Automation: Free Ways & Setup",
  description:
    "Send an automatic DM when someone comments a keyword on your post or Reel. Meta's rules (one reply, 7 days), setup steps, free options and message examples.",
  tag: "Guide",
  published: "2026-11-13",
  updated: "2026-11-13",
  keywords: [
    "instagram comment to dm automation",
    "instagram comment to dm automation free",
    "instagram auto dm from comment free",
    "instagram comment auto reply",
    "how to automatically send a dm when someone comments on instagram",
    "comment to dm instagram",
    "auto reply instagram comments",
  ],
  answer:
    "Comment-to-DM automation sends a private message to anyone who comments a chosen keyword on your Instagram post, Reel, ad or Live. It is allowed: Instagram's official API calls it a private reply. You get one private message per comment, it must be sent within 7 days of the comment, and you can only keep talking if the person replies, which opens a 24-hour window. To set it up, connect a chatbot tool to your professional account, choose a post and a keyword, and write the message.",
  takeaways: [
    "One comment allows one private reply. A second message is only possible after the person answers.",
    "The private reply must go out within 7 days of the comment. On an Instagram Live, only while the broadcast is running.",
    "Followers receive it in their inbox. People who don't follow you receive it in Requests.",
    "Meta limits private replies to 750 an hour per professional account on posts and Reels.",
    "The person does not need to follow you, and you don't need their username in advance.",
  ],
  howToName: "How to set up Instagram comment-to-DM automation",
  sections: [
    {
      id: "what-is-comment-to-dm",
      heading: "What is comment-to-DM automation on Instagram?",
      blocks: [
        {
          type: "p",
          text: "Comment-to-DM automation is a rule that says: when someone comments a certain word under a certain post, send that person a direct message. Creators use it for \"comment LINK and I'll send it to you\". Shops use it to send prices, sizes and discount codes.",
        },
        {
          type: "p",
          text: "It works in four stages.",
        },
        {
          type: "ol",
          items: [
            "A person comments your keyword, for example **GUIDE**, on a post, Reel, ad or Live.",
            "Instagram notifies your connected tool about the new comment.",
            "The tool posts a short public reply under the comment, if you want one, and sends one private message to the commenter. Instagram adds a link to the post they commented on.",
            "If the person answers the message, a normal 24-hour conversation opens and your chatbot or your team can continue.",
          ],
        },
      ],
    },
    {
      id: "is-it-allowed",
      heading: "Is comment-to-DM allowed on Instagram?",
      blocks: [
        {
          type: "p",
          text: "Yes. It is an official feature of Instagram's messaging API, where Meta calls it Private Replies. These are the rules in Meta's documentation as of November 2026.",
        },
        {
          type: "table",
          caption: "Meta's rules for private replies to Instagram comments",
          head: ["Rule", "Detail"],
          rows: [
            ["Messages per comment", "One. Only a single private message can be sent for each comment."],
            ["Time limit on posts, Reels and ads", "Within 7 days of the comment"],
            ["Time limit on Instagram Live", "Only during the live broadcast. Once it ends, private replies can't be sent."],
            ["Where the message lands", "The inbox if the person follows you, Requests if they don't"],
            ["Continuing the chat", "Only after the person replies. Their reply opens the standard 24-hour window."],
            ["Speed limit", "750 private replies an hour per professional account on posts and Reels. 100 a second during a Live."],
            ["Account type", "Instagram professional account (Business or Creator)"],
          ],
        },
        {
          type: "p",
          text: "Source: [Meta's Private Replies documentation](https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies) and the [Instagram Platform overview](https://developers.facebook.com/docs/instagram-platform/overview).",
        },
      ],
    },
    {
      id: "setup",
      heading: "How do you set up comment-to-DM automation?",
      blocks: [
        {
          type: "steps",
          items: [
            {
              title: "Connect a tool to your professional account",
              body: "Use a chatbot maker that connects through Instagram's own login and asks for permission to manage comments and messages. Personal accounts can't use this feature.",
            },
            {
              title: "Choose the post and the keyword",
              body: "Pick one post or Reel and one word people would only type on purpose, such as GUIDE, PRICE or MENU. Avoid everyday words like \"yes\" or \"love\", which fire on ordinary comments.",
            },
            {
              title: "Write the public reply",
              body: "A short line such as \"Sent! Check your DMs\" tells the commenter and everyone reading that the offer is real. Write three or four versions so the thread doesn't fill with identical replies.",
            },
            {
              title: "Write the private message",
              body: "You get one message, so put the thing you promised in it: the link, the price or the code. Don't spend it on \"Hi, how can I help?\".",
            },
            {
              title: "End with a question",
              body: "A reply from the person is what opens the 24-hour conversation. Ask something easy, like \"Want the size guide too?\".",
            },
            {
              title: "Test, then announce the keyword",
              body: "Comment from a second account and check both the public reply and the DM. Then say the keyword in the video, write it in the caption and pin a comment that repeats it.",
            },
          ],
        },
        {
          type: "cta",
          title: "Turn comments into conversations",
          text: "Instaboti replies to keyword comments, sends the DM and lets an AI agent continue the chat from your business information. Free to start, no credit card.",
        },
      ],
    },
    {
      id: "free-options",
      heading: "Can you do comment-to-DM for free?",
      blocks: [
        {
          type: "p",
          text: "Yes, at small volumes. There are four routes.",
        },
        {
          type: "table",
          caption: "Free ways to send a DM when someone comments",
          head: ["Route", "What is free", "The catch"],
          rows: [
            ["Meta Business Suite", "Several 2026 guides report a basic comment-to-message automation under Inbox, Automations", "We couldn't confirm it in Meta's help pages, so it may not be on your account. Reported as one keyword and desktop only."],
            ["ManyChat Free", "25 active contacts a month and four live automations", "One popular Reel passes 25 people quickly. See [Is ManyChat free?](/blog/is-manychat-free)"],
            ["Instaboti", "Free to start, no credit card", "Instagram only"],
            ["Build it yourself with n8n or code", "No licence fee", "You need a Meta app, App Review, hosting and time"],
          ],
        },
      ],
    },
    {
      id: "examples",
      heading: "Comment-to-DM message examples",
      blocks: [
        {
          type: "p",
          text: "Replace the parts in [brackets]. The public replies go under the comment, and the private messages go to the inbox.",
        },
        { type: "h3", text: "Public replies under the comment" },
        {
          type: "examples",
          items: [
            { label: "Public reply 1", text: "Sent! Check your DMs 📩" },
            { label: "Public reply 2", text: "Just messaged you the link, [name]. Look in your message requests if you don't see it." },
            { label: "Public reply 3", text: "On its way to your inbox now. Thanks for asking!" },
          ],
        },
        { type: "h3", text: "Private messages" },
        {
          type: "examples",
          items: [
            { label: "Link delivery", text: "Hi [name]! Here's the link you asked for: [link]. Want me to send the size guide too?" },
            { label: "Free guide", text: "Thanks for commenting! Your free [guide name] is here: [link]. What's the one thing you're trying to fix right now? I'll point you to the right page." },
            { label: "Price request", text: "Thanks for asking about [product]. It's [price], with delivery in [2 to 4 days]. Would you like the order link, or do you have a question first?" },
            { label: "Discount code", text: "Here's your code: [CODE] for [10%] off until [date]. Shop here: [link]. Shall I check stock in your size?" },
            { label: "Booking", text: "Hi [name], thanks for your interest in [service]. You can pick a time here: [link]. Which day suits you best? I can check it for you." },
          ],
        },
      ],
    },
    {
      id: "viral-posts",
      heading: "What happens when a post goes viral?",
      blocks: [
        {
          type: "p",
          text: "Meta's limit of 750 private replies an hour decides how fast commenters get their DM. Past that number, replies have to queue.",
        },
        {
          type: "table",
          caption: "Time to send every DM at 750 private replies an hour",
          head: ["Keyword comments received", "Time to reply to all of them"],
          rows: [
            ["750", "1 hour"],
            ["3,000", "4 hours"],
            ["5,000", "About 6 hours 40 minutes"],
            ["18,000", "24 hours"],
          ],
        },
        {
          type: "p",
          text: "These times are our arithmetic from Meta's published limit. The 7-day rule gives room for a queue, since 750 an hour adds up to 126,000 replies in a week, but people who wait hours for a link lose interest. For big launches, put the link in your bio as well.",
        },
      ],
    },
    {
      id: "mistakes",
      heading: "What mistakes should you avoid?",
      blocks: [
        {
          type: "ul",
          items: [
            "**A keyword that is too common.** Ordinary comments will trigger DMs nobody asked for.",
            "**An empty first message.** You only get one. Deliver what you promised in it.",
            "**No question at the end.** Without a reply from the person, the conversation stops there.",
            "**Forgetting the 7 days.** A comment from two weeks ago can no longer get a private reply, even if the post is still popular.",
            "**The same public reply every time.** A thread of identical replies looks like spam to readers. Rotate a few versions.",
            "**Not telling people to check Requests.** Non-followers receive the DM in message requests, where it is easy to miss.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Does someone need to follow me to get the automatic DM?",
      a: "No. Anyone who comments can receive the private reply. Followers get it in their main inbox, and people who don't follow you get it in message requests.",
    },
    {
      q: "Can I send a second DM if the person doesn't answer?",
      a: "No. Meta allows a single private reply per comment. You can only send more after the person replies, which opens a 24-hour messaging window.",
    },
    {
      q: "Does comment-to-DM work on Reels, ads and Lives?",
      a: "Yes. Meta's API supports comments on posts, Reels, ads and Live broadcasts. For a Live, the private reply has to be sent while the broadcast is still running.",
    },
    {
      q: "Does comment-to-DM work on old posts?",
      a: "Yes, for new comments. The 7-day limit counts from the date of each comment, not from the date of the post. A fresh comment on a year-old Reel can still get a DM.",
    },
    {
      q: "Is comment-to-DM automation free?",
      a: "It can be at low volume. ManyChat's free plan covers 25 active contacts a month, and Instaboti is free to start with no credit card. Building it yourself on the API has no licence fee but takes developer time.",
    },
    {
      q: "Can AI answer after the first automatic DM?",
      a: "Yes. Once the person replies, an AI chatbot can continue the conversation for 24 hours after each of their messages, answering questions about products, prices and bookings from your own information.",
    },
  ],
  sources: [
    { label: "Meta: Private replies to comments (Instagram messaging API)", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
    { label: "Meta: Instagram Platform overview (rate limits, inbox folders)", url: "https://developers.facebook.com/docs/instagram-platform/overview" },
    { label: "Meta: Messenger Platform and IG Messaging API policy", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "ManyChat: pricing", url: "https://manychat.com/pricing" },
  ],
  related: ["instagram-auto-reply-message-examples", "instagram-dm-automation"],
};
