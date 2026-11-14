import type { Post } from "@/lib/blog";

export const isManychatFree: Post = {
  slug: "is-manychat-free",
  title: "Is ManyChat Free? 2026 Pricing, Limits and Alternatives for Instagram",
  metaTitle: "Is ManyChat Free? 2026 Pricing, Limits & Alternatives",
  description:
    "ManyChat's free plan now covers 25 active contacts a month. See every 2026 plan and price, how active contacts are billed, and the alternatives for Instagram.",
  tag: "Comparison",
  published: "2026-11-13",
  updated: "2026-11-13",
  keywords: [
    "is manychat free",
    "manychat pricing",
    "manychat free plan",
    "manychat alternatives for instagram",
    "manychat alternative free",
    "is manychat safe",
    "manychat vs instaboti",
  ],
  answer:
    "Yes, ManyChat has a free plan, but since its pricing change on 2 March 2026 the plan covers only 25 active contacts a month, two channels and four live automations, with no AI. Paid plans start at $14 a month (Essential, billed yearly, 250 active contacts). Pro costs $39 a month, or $29 a month billed yearly, for 2,500 active contacts. Contacts above your plan's allowance are billed one by one.",
  takeaways: [
    "ManyChat Free: $0, 25 active contacts a month, 2 channels, 4 live automations, 1 user. No WhatsApp, SMS, email or AI.",
    "The free plan was 1,000 contacts before 2 March 2026. Older articles still quote that number, and the old $15 Pro price.",
    "An active contact is a person who interacted with your ManyChat automation in the current billing month. Each person is counted once a month.",
    "Overage on monthly billing is $0.10 per extra active contact on Essential, $0.05 on Pro and $0.025 on Business.",
    "ManyChat connects through Instagram's official API. The usual reasons people look for an alternative are the per-contact pricing and the work of building flows.",
  ],
  sections: [
    {
      id: "is-manychat-free",
      heading: "Is ManyChat free?",
      blocks: [
        {
          type: "p",
          text: "ManyChat is free for up to 25 active contacts a month. The Free plan is a real plan, not a timed trial, but the limit is small enough that it works as a test bench, not as a way to run a business account.",
        },
        {
          type: "table",
          caption: "What ManyChat's Free plan includes (checked 13 November 2026)",
          head: ["", "ManyChat Free"],
          rows: [
            ["Price", "$0"],
            ["Active contacts a month", "25"],
            ["Channels", "Up to 2, from Instagram, TikTok, Facebook Messenger and Telegram"],
            ["Live automations", "Up to 4 at a time"],
            ["Users", "1 user and 1 inbox seat"],
            ["WhatsApp, SMS, email", "Not included"],
            ["AI replies", "Not included. AI starts on Pro."],
          ],
        },
        {
          type: "p",
          text: "Twenty-five active contacts means 25 different people in a month. One Reel with a comment keyword can pass that in an afternoon. We found no published overage rate for the Free plan, so treat 25 as the ceiling and plan to upgrade before a campaign goes live.",
        },
      ],
    },
    {
      id: "pricing",
      heading: "How much does ManyChat cost in 2026?",
      blocks: [
        {
          type: "p",
          text: "ManyChat has five plans. Each is priced by the number of active contacts it includes, and the prices below are in US dollars from ManyChat's pricing page and help centre on 13 November 2026.",
        },
        {
          type: "table",
          caption: "ManyChat plans and prices, November 2026",
          head: ["Plan", "Active contacts a month", "Price", "Extra contact (monthly billing)"],
          rows: [
            ["Free", "25", "$0", "No overage rate published"],
            ["Essential", "250", "$14 a month, billed yearly ($168)", "$0.10"],
            ["Pro", "2,500", "$39 a month, or $29 a month billed yearly", "$0.05"],
            ["Business", "7,500", "$69 a month, billed yearly ($828)", "$0.025"],
            ["Advanced", "25,000", "$139 a month, billed yearly ($1,668)", "Custom"],
          ],
        },
        {
          type: "note",
          title: "Check the price for your country",
          text: "ManyChat says prices and plan availability vary by region, and paying month by month costs more than the yearly figures above. Confirm on [manychat.com/pricing](https://manychat.com/pricing) before you budget.",
        },
        {
          type: "p",
          text: "Pricing changed on 2 March 2026. Before that, ManyChat charged by the total number of contacts you stored, Pro started at $15 a month and the Free plan allowed 1,000 contacts. Many articles and videos still show those numbers.",
        },
      ],
    },
    {
      id: "active-contacts",
      heading: "What is an active contact in ManyChat?",
      blocks: [
        {
          type: "p",
          text: "An active contact is a person who has interacted with you through ManyChat during your current billing month. Someone who messages ten times still counts once. People who don't interact in a month stay saved in your account and aren't counted for that month.",
        },
        {
          type: "p",
          text: "This matters because your bill follows your reach. A quiet month is cheap. A viral month is not, because on paid plans the automations keep running past the allowance and each extra person is charged.",
        },
        {
          type: "table",
          caption: "Worked examples on Pro with monthly billing ($39 for 2,500 active contacts, then $0.05 each)",
          head: ["Active contacts in the month", "Extra contacts", "Bill for the month"],
          rows: [
            ["2,000", "0", "$39"],
            ["3,000", "500", "$39 + $25 = $64"],
            ["5,000", "2,500", "$39 + $125 = $164"],
            ["10,000", "7,500", "$39 + $375 = $414"],
          ],
        },
        {
          type: "p",
          text: "These bills are our arithmetic from ManyChat's published rates, before any extra seats or message fees. At higher volumes a larger plan costs less than overage, so the practical question is which plan fits your busiest month.",
        },
      ],
    },
    {
      id: "is-manychat-safe",
      heading: "Is ManyChat safe and legit for Instagram?",
      blocks: [
        {
          type: "p",
          text: "Yes. ManyChat is a long-established product that connects to Instagram through Meta's official messaging API, which is the approved route for automation. You log in through Meta's own screen and never give ManyChat your Instagram password.",
        },
        {
          type: "p",
          text: "What can still go wrong depends on how any tool is used, not on which tool it is. Meta's rules apply to every chatbot: reply only to people who contacted you, stay inside the 24-hour window, and send one private reply per comment. Our [DM automation guide](/blog/instagram-dm-automation) lists them.",
        },
      ],
    },
    {
      id: "what-manychat-does-well",
      heading: "What does ManyChat do well?",
      blocks: [
        {
          type: "ul",
          items: [
            "**A mature flow builder.** You can map a campaign step by step, with conditions, tags and delays.",
            "**Many channels in one place.** Instagram, TikTok, Facebook Messenger and Telegram, with WhatsApp, SMS and email on paid plans.",
            "**A large community.** There are templates, tutorials and a public forum for nearly every use, so answers are easy to find.",
            "**AI on Pro and above.** AI replies are included from the Pro plan at no extra charge, according to ManyChat.",
          ],
        },
        {
          type: "p",
          text: "If your marketing runs on planned campaigns such as giveaways, lead magnets and launch sequences, ManyChat is a strong choice and the price is easy to justify.",
        },
      ],
    },
    {
      id: "when-to-look-elsewhere",
      heading: "When should you look for a ManyChat alternative?",
      blocks: [
        {
          type: "p",
          text: "People search for a ManyChat alternative for four reasons.",
        },
        {
          type: "ol",
          items: [
            "**The free plan is too small.** 25 active contacts isn't enough to see whether automation pays for itself.",
            "**The bill moves with your reach.** Per-contact pricing is hard to predict if your posts sometimes go viral.",
            "**AI needs the Pro plan.** Free and Essential send only the replies you wrote in advance.",
            "**Flows take upkeep.** Every new question needs a new branch, and customers who type freely fall off the path.",
          ],
        },
      ],
    },
    {
      id: "alternatives",
      heading: "What are the ManyChat alternatives for Instagram?",
      blocks: [
        {
          type: "p",
          text: "The alternatives fall into four groups. Pick the group first, then compare tools inside it.",
        },
        {
          type: "table",
          caption: "Kinds of ManyChat alternative for Instagram",
          head: ["Kind", "Examples", "Choose it when"],
          rows: [
            ["Instagram's free built-in replies", "Instant reply, away message, FAQs in Meta Business Suite", "You get a few repeated questions and fixed answers are enough"],
            ["Other flow builders", "Chatfuel and LinkDM are the two names most often searched next to ManyChat", "You like flows but want different pricing or a simpler tool"],
            ["AI chatbot makers", "Instaboti", "Customers ask open questions and you don't want to build branches"],
            ["Do it yourself", "The Instagram API with n8n or your own code", "You have a developer and unusual requirements"],
          ],
        },
        {
          type: "p",
          text: "We name Chatfuel and LinkDM because \"manychat vs chatfuel\" and \"manychat vs linkdm\" are the comparisons Google and Bing suggest most. We haven't tested them, so check their own pricing pages.",
        },
      ],
    },
    {
      id: "manychat-vs-instaboti",
      heading: "ManyChat vs Instaboti: what is the difference?",
      blocks: [
        {
          type: "p",
          text: "ManyChat is a flow builder that added AI. Instaboti is an AI chatbot maker that added keyword triggers. This is our own product, so read the table with that in mind. We have listed where ManyChat is ahead.",
        },
        {
          type: "table",
          caption: "ManyChat vs Instaboti for Instagram",
          head: ["", "ManyChat", "Instaboti"],
          rows: [
            ["Core idea", "You design flows. Keywords and buttons move people along them.", "An AI agent answers from your website, FAQs and price list."],
            ["Open, free-text questions", "With AI, on Pro and above", "Yes, this is what it is built for"],
            ["Comment-to-DM and keyword triggers", "Yes", "Yes"],
            ["Story replies", "Yes", "Yes"],
            ["Channels", "Instagram, TikTok, Messenger, Telegram, plus WhatsApp, SMS and email on paid plans", "Instagram only"],
            ["Track record", "Long established, large community and template library", "New"],
            ["Getting started", "Free for 25 active contacts a month", "Free to start, no credit card"],
            ["Human handover", "Yes, shared inbox", "Yes, shared inbox and AI off per contact"],
          ],
        },
        {
          type: "p",
          text: "Choose ManyChat if you need several channels or detailed campaign flows. Choose Instaboti if Instagram is your main channel and your customers ask questions a flow can't predict.",
        },
        {
          type: "cta",
          title: "See how an AI agent handles your DMs",
          text: "Connect your Instagram account, add your business information and test Instaboti on real messages. Free to start, no credit card.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Is ManyChat free forever?",
      a: "ManyChat lists Free as a plan, not a trial, and shows no end date for it. The limit is usage: 25 active contacts a month, two channels and four live automations.",
    },
    {
      q: "How much is ManyChat Pro?",
      a: "ManyChat Pro costs $39 a month, or $29 a month billed yearly, and includes 2,500 active contacts a month. Extra active contacts cost $0.05 each on monthly billing. Prices can differ by country.",
    },
    {
      q: "What happens when I go over my ManyChat contact limit?",
      a: "On paid plans the automations keep running and each extra active contact is billed: $0.10 on Essential, $0.05 on Pro and $0.025 on Business with monthly billing. We found no published overage rate for the Free plan, so treat 25 as its ceiling.",
    },
    {
      q: "Does ManyChat's free plan include AI?",
      a: "No. According to ManyChat, AI replies are included from the Pro plan. Free and Essential send the replies you wrote in advance.",
    },
    {
      q: "Is ManyChat safe for Instagram?",
      a: "Yes. ManyChat connects through Meta's official Instagram messaging API and you log in on Meta's own screen. As with any chatbot, you still have to follow Meta's messaging rules.",
    },
    {
      q: "Is there a free ManyChat alternative for Instagram?",
      a: "Yes. Instagram's built-in instant reply, away message and FAQs are free. Instaboti, an Instagram AI chatbot maker, is free to start with no credit card.",
    },
  ],
  sources: [
    { label: "ManyChat: pricing page", url: "https://manychat.com/pricing" },
    { label: "ManyChat help centre: Active Contacts", url: "https://help.manychat.com/hc/en-us/articles/25800323349020-Active-Contacts" },
    { label: "ManyChat help centre: Free plan", url: "https://help.manychat.com/hc/en-us/articles/25800197498652-Free-plan" },
    { label: "ManyChat help centre: Pro plan", url: "https://help.manychat.com/hc/en-us/articles/25800228332572-Pro-plan" },
    { label: "ManyChat blog: Manychat pricing is changing", url: "https://manychat.com/blog/manychat-pricing-is-changing/" },
    { label: "Meta: Messenger Platform and IG Messaging API policy", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
  ],
  related: ["instagram-dm-automation", "how-to-make-instagram-chatbot"],
};
