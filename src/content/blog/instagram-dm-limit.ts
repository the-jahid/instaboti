import type { Post } from "@/lib/blog";

export const instagramDmLimit: Post = {
  slug: "instagram-dm-limit",
  title: "Instagram DM Limit: How Many DMs Can You Send a Day? (2026)",
  metaTitle: "Instagram DM Limit Per Day, Per Hour & Characters (2026)",
  description:
    "Instagram publishes no daily DM limit for people, but Meta does publish API limits: 100 messages a second, 750 comment replies an hour and 1,000 bytes per message. Every number, sourced.",
  tag: "Explainer",
  published: "2026-12-07",
  updated: "2026-12-07",
  keywords: [
    "instagram dm limit",
    "instagram dm limit per day",
    "how many dms can you send on instagram per day",
    "instagram dm limit character",
    "instagram message limit",
    "instagram api rate limit",
  ],
  answer:
    "Instagram does not publish a daily limit for DMs you send by hand. Third-party guides estimate 20 to 50 a day to non-followers for a new account and more for older ones, but those are estimates, and Instagram decides case by case. For automated messages through Meta's official API, Meta does publish limits: 100 text messages a second per professional account, 10 a second for audio or video, 750 private replies to comments an hour, and text messages up to 1,000 bytes.",
  takeaways: [
    "No official daily DM cap exists for manual messages. Any exact number you read online is an estimate.",
    "Meta's API limits are speed limits (per second and per hour), not daily totals.",
    "Comment-to-DM is the tightest limit: 750 private replies an hour, so 3,000 comments take about 4 hours to answer.",
    "A text message can be 1,000 bytes: about 1,000 characters in English, roughly half that in Arabic and a third in Hindi.",
    "The 24-hour window limits who you can message more than the speed limits do.",
  ],
  sections: [
    {
      id: "manual-vs-api",
      heading: "Is there a daily DM limit on Instagram?",
      blocks: [
        {
          type: "p",
          text: "Not one that Instagram publishes. There are two separate systems, and they have different kinds of limits.",
        },
        {
          type: "table",
          caption: "Instagram DM limits by how the messages are sent (December 2026)",
          head: ["", "DMs sent by hand in the app", "Automated DMs through Meta's API"],
          rows: [
            ["Published by Meta?", "No", "Yes, in the Instagram Platform documentation"],
            ["Kind of limit", "Unpublished; Instagram flags behaviour that looks like spam", "Speed limits per second and per hour"],
            ["Who you can message", "Anyone, though non-followers land in message requests", "Only people who contacted you first"],
            ["What happens past the limit", "A temporary \"action blocked\" or \"try again later\"", "The API returns an error and the tool has to wait and retry"],
          ],
        },
        {
          type: "p",
          text: "Guides from automation vendors put new accounts at roughly 20 to 50 DMs a day to non-followers and established accounts at 50 to 150. Treat those as rough community estimates. The same guides note that one account can message 100 strangers in a day without trouble while another is blocked at 20, because Instagram weighs account age, reports and how similar the messages are.",
        },
      ],
    },
    {
      id: "api-limits",
      heading: "What are Instagram's API rate limits for messages?",
      blocks: [
        {
          type: "p",
          text: "These are the limits Meta documents for the Instagram messaging API, per professional account, as of December 2026.",
        },
        {
          type: "table",
          caption: "Instagram messaging API limits, per professional account",
          head: ["What is limited", "Limit"],
          rows: [
            ["Send API, text messages", "100 calls a second"],
            ["Send API, audio or video", "10 calls a second"],
            ["Conversations API (reading conversations)", "2 calls a second"],
            ["Private replies to comments on posts and Reels", "750 calls an hour"],
            ["Private replies to comments on a Live", "100 calls a second, only while the broadcast runs"],
            ["Length of one text message", "1,000 bytes"],
          ],
        },
        {
          type: "note",
          title: "What about \"200 DMs an hour\"?",
          text: "You will see 200 automated DMs an hour quoted in many articles. We found no such cap in Meta's messaging documentation; 200 per hour appears in Meta's general platform limits for other endpoints, and some tools use it as their own pacing rule. Check Meta's rate-limit page before you rely on any figure.",
        },
      ],
    },
    {
      id: "what-limits-mean",
      heading: "What do those limits mean in practice?",
      blocks: [
        {
          type: "p",
          text: "For DMs, 100 messages a second is far more than a single business receives. The comment limit is the one you will notice during a viral post or a giveaway.",
        },
        {
          type: "table",
          caption: "Time to send one private reply to every comment at 750 an hour",
          head: ["Comments with the keyword", "Time to reply to all of them"],
          rows: [
            ["500", "About 40 minutes"],
            ["750", "1 hour"],
            ["3,000", "About 4 hours"],
            ["10,000", "About 13 hours"],
          ],
        },
        {
          type: "p",
          text: "A good tool queues the extra replies and sends them as the limit allows. The 7-day deadline for private replies leaves plenty of room, but late replies convert worse, so for a big launch spread the keyword across several posts or ask people to DM the keyword instead, which uses the much higher DM limit.",
        },
      ],
    },
    {
      id: "character-limit",
      heading: "What is the Instagram DM character limit?",
      blocks: [
        {
          type: "p",
          text: "For messages sent through the API, Meta sets the limit in bytes: 1,000 bytes per text message. Text is sent as UTF-8, where characters take different amounts of space, so the character count depends on the language.",
        },
        {
          type: "table",
          caption: "About how many characters fit in 1,000 bytes",
          head: ["Writing", "Bytes per character (UTF-8)", "Approximate characters per message"],
          rows: [
            ["English and other plain Latin text", "1", "About 1,000"],
            ["Spanish, French, Portuguese with accents", "1, with 2 for each accented letter", "Slightly under 1,000"],
            ["Arabic, Hebrew, Russian", "2 (spaces are 1)", "About 500 to 550"],
            ["Hindi, Bengali, Thai", "3 (spaces are 1)", "About 350"],
            ["Most emoji", "4 or more", "Each emoji costs 4 or more"],
          ],
        },
        {
          type: "p",
          text: "Instagram doesn't publish a separate limit for messages typed in the app. If an automated reply is longer than 1,000 bytes, the tool should split it into two messages at a sentence break. Shorter is better anyway: most answers on a phone screen fit in two or three sentences.",
        },
      ],
    },
    {
      id: "messaging-window",
      heading: "How long can you keep replying to someone?",
      blocks: [
        {
          type: "p",
          text: "Time windows limit automated DMs more than speed does.",
        },
        {
          type: "table",
          caption: "Instagram messaging windows",
          head: ["Situation", "How long you can reply"],
          rows: [
            ["After the person's last message (bot or human)", "24 hours"],
            ["Conversation started by a click-to-Direct ad", "Up to 7 days"],
            ["A human replying with the Human Agent tag", "Up to 7 days after the last message"],
            ["A comment on a post or Reel", "One private reply within 7 days"],
            ["A comment on a Live", "One private reply while the Live is running"],
          ],
        },
        {
          type: "p",
          text: "Each new message from the person restarts the 24 hours. That is why good automated replies end with a short question: the answer keeps the conversation open.",
        },
      ],
    },
    {
      id: "avoid-blocks",
      heading: "How do you avoid hitting Instagram's DM limits?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Let people come to you.** Comment keywords, story prompts and \"DM us\" calls to action create conversations the API allows and Instagram expects.",
            "**Don't send cold DMs in bulk,** by hand or by software. That is the behaviour the unpublished limits are designed to stop.",
            "**Vary your words.** Hundreds of identical messages with the same link look like spam even when each one was invited.",
            "**Use an official tool** that queues messages when it reaches Meta's speed limits instead of retrying blindly.",
            "**Watch for reports.** If people block or report your messages, change what you send before you send more.",
          ],
        },
        {
          type: "p",
          text: "More on what is and isn't allowed is in [Is Instagram automation safe?](/blog/is-instagram-automation-safe).",
        },
        {
          type: "cta",
          title: "Reply to every DM without watching the limits",
          text: "Instaboti uses Meta's official Instagram API, replies only to people who contact you and keeps replies inside Instagram's windows. Free to start, no credit card.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "How many DMs can I send on Instagram per day?",
      a: "Instagram doesn't publish a daily number for DMs sent by hand. Community estimates are 20 to 50 a day to non-followers for new accounts and more for older ones. Messages to people who already follow or message you are rarely a problem.",
    },
    {
      q: "How many DMs can an Instagram bot send per hour?",
      a: "Through Meta's official API, a professional account can send up to 100 text messages a second and 750 private replies to comments an hour. Bots can only message people who contacted the account first.",
    },
    {
      q: "What is the Instagram DM character limit?",
      a: "For messages sent through Meta's API, the limit is 1,000 bytes. That is about 1,000 characters of English, roughly 500 in Arabic and about 350 in Hindi, because those letters take more bytes in UTF-8.",
    },
    {
      q: "What happens if I go over the Instagram DM limit?",
      a: "In the app, Instagram usually shows a temporary 'action blocked' or 'try again later' message. Through the API, the request returns an error and the tool has to wait before sending again.",
    },
    {
      q: "Is there a limit on comment-to-DM replies?",
      a: "Yes. Meta allows one private reply per comment, within 7 days, and up to 750 private replies an hour per professional account on posts and Reels.",
    },
    {
      q: "Do message requests count toward the limit?",
      a: "Instagram doesn't publish how it counts them. Messages to people who don't follow you land in their message requests, and sending many of them is the behaviour most likely to trigger a temporary block.",
    },
  ],
  sources: [
    { label: "Meta: Instagram Platform overview (rate limits)", url: "https://developers.facebook.com/docs/instagram-platform/overview" },
    { label: "Meta: Instagram messaging API with Instagram Login (Send API, message size)", url: "https://developers.facebook.com/docs/instagram-platform/instagram-api-with-instagram-login/messaging-api" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
    { label: "Meta: Messenger Platform and IG Messaging API policy (messaging windows, Human Agent tag)", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Reachlee: Instagram DM limits (2026), every number sourced (third-party estimates)", url: "https://www.reachlee.co/guides/instagram-dm-limits/" },
  ],
  related: ["is-instagram-automation-safe", "instagram-comment-to-dm-automation"],
};
