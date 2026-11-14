import type { Post } from "@/lib/blog";

export const salons: Post = {
  slug: "instagram-chatbot-for-salons",
  title: "Instagram Chatbot for Salons: An AI Receptionist That Books Clients from Your DMs",
  metaTitle: "Instagram Chatbot for Salons: AI Receptionist for DMs",
  description:
    "How hair, nail, lash and beauty salons and makeup artists use an Instagram AI chatbot to answer price and availability DMs, send the booking link and share policies.",
  tag: "Industry",
  published: "2026-11-14",
  updated: "2026-11-14",
  keywords: [
    "instagram chatbot for salons",
    "ai receptionist for salons",
    "ai receptionist for hair salon",
    "ai receptionist for nail salon",
    "ai chatbot for salons",
    "how to book appointments on instagram",
    "instagram booking system free",
    "instagram for hair salon",
    "instagram for nail salon",
    "instagram for makeup artist",
  ],
  answer:
    "For a salon, an Instagram chatbot works as an AI receptionist inside your DMs. It answers \"how much is balayage?\", \"any slots on Saturday?\" and \"do you do gel extensions?\" within seconds, sends your booking link or collects the service, day, time and name, and explains your deposit and cancellation policy the same way every time. Questions that need a stylist's eye, such as colour corrections or a photo of a look, go to a person. It keeps answering while you're with a client, which is when most salon DMs go unanswered. With Instaboti a free first version takes about 2 minutes to set up.",
  takeaways: [
    "Salon DMs arrive while your hands are busy. An AI receptionist answers prices, availability and policies instantly and sends the booking link.",
    "Instagram's Book now button connects to a partner booking service, and only one action button shows on a profile. The chatbot answers people who message first and sends the same booking link.",
    "Give the bot \"from\" prices and the reason prices vary (hair length, removal of old work), and let it pass photo-based quotes to a stylist.",
    "State your deposit, late and cancellation rules in the bot's information so every client hears the same policy before booking.",
    "Meta allows one private reply per comment, within 7 days, so a keyword such as BOOK under a transformation Reel can send prices and the booking link by DM.",
  ],
  howToName: "How to set up an Instagram chatbot for a salon",
  sections: [
    {
      id: "why-salons-miss-dms",
      heading: "Why do salons miss so many Instagram DMs?",
      blocks: [
        {
          type: "p",
          text: "Because the people who answer them are holding scissors, a nail drill or lash tweezers. A stylist can't stop a colour application to reply \"yes, we have Saturday at 2\". By the time the client leaves, the person who asked has booked somewhere else.",
        },
        {
          type: "p",
          text: "Instagram is also where beauty clients shop around. They see a transformation Reel, message three salons with the same question, and book with the first one that answers clearly. Speed and a clear price win the booking more often than a perfect reply two hours later.",
        },
        {
          type: "p",
          text: "An AI receptionist on Instagram fixes the gap. It connects through Instagram's official messaging API, answers from the prices, services and policies you give it, and hands the conversation to you when it needs a professional opinion.",
        },
      ],
    },
    {
      id: "what-it-handles",
      heading: "What can an AI receptionist answer for a salon?",
      blocks: [
        {
          type: "table",
          caption: "Salon DMs an Instagram AI chatbot can handle",
          head: ["Client asks", "What the chatbot does", "What you give it"],
          rows: [
            ["\"How much for balayage?\"", "Gives the \"from\" price and what changes it, offers a consultation", "Service list with from-prices and what affects them"],
            ["\"Any slots Saturday?\"", "Sends the booking link, or collects the day and time for you to confirm", "Your booking link or booking rules"],
            ["\"Do you do gel-X / lash lifts / bridal makeup?\"", "Says yes or no from your service list, with duration and price", "Full service menu"],
            ["\"Is there a deposit?\"", "Explains deposit, late arrival and cancellation rules", "Your policies in plain words"],
            ["\"Where are you? Is there parking?\"", "Sends the address, map link and parking notes", "Location details"],
            ["\"Can you do this?\" with a photo", "Hands the chat to a stylist for a proper quote", "A handover rule for photo quotes"],
            ["\"How do I look after my lashes?\"", "Shares your aftercare instructions", "Aftercare notes per service"],
            ["\"Do you sell gift cards?\"", "Explains how to buy one and sends the link", "Gift card details"],
          ],
        },
      ],
    },
    {
      id: "booking",
      heading: "How do you book salon appointments from Instagram DMs?",
      blocks: [
        {
          type: "p",
          text: "Most salons already use a booking app. The simplest setup is to let the chatbot answer questions first and then send the link to that app, so clients pick a free slot themselves and the app handles reminders.",
        },
        {
          type: "ol",
          items: [
            "The client asks a question in the DM, comments a keyword or replies to your Story.",
            "The bot answers the question: price, duration, what's included.",
            "The bot sends your booking link for that service, with one line about the deposit or cancellation rule.",
            "If the client can't book online, the bot collects the service, preferred days and times, name and phone number and passes them to you to confirm.",
          ],
        },
        {
          type: "note",
          title: "Instagram's Book now button and a chatbot work together",
          text: "Instagram lets a business profile show a **Book now** button connected to a partner booking service. Instagram's Help Center says only one action button shows at a time and that partner providers are limited. The button serves clients who are ready to book. The chatbot serves everyone who asks a question first, then sends the same link.",
        },
      ],
    },
    {
      id: "by-business-type",
      heading: "How does it work for hair, nails, lashes and makeup artists?",
      blocks: [
        {
          type: "h3",
          text: "Hair salons and barbers",
        },
        {
          type: "p",
          text: "Colour prices depend on hair length, thickness and history, so give the bot from-prices and tell it to offer a consultation for anything complex. If your colour brand's instructions require a skin test before colour, put that in the bot's information so every new colour client hears it before booking.",
        },
        {
          type: "h3",
          text: "Nail salons and nail techs",
        },
        {
          type: "p",
          text: "Clients ask about removal of another salon's work, nail art pricing and how long a set lasts. List removal fees and art tiers (simple, detailed, hand-painted) so the bot can quote, and send photos of complex designs to you.",
        },
        {
          type: "h3",
          text: "Lash and brow artists",
        },
        {
          type: "p",
          text: "Infills are booked on a timetable: if your rule is \"infill within 3 weeks, otherwise a full set\", the bot explains it before the client books the wrong service. Add aftercare notes so the bot can answer the day-after questions too.",
        },
        {
          type: "h3",
          text: "Makeup artists",
        },
        {
          type: "p",
          text: "Bridal and event enquiries need the same details every time: date, location, number of people, start time and whether a trial is wanted. The bot collects them and passes a complete enquiry to you for the quote.",
        },
      ],
    },
    {
      id: "setup",
      heading: "How do you set up a salon chatbot on Instagram in 2 minutes?",
      blocks: [
        {
          type: "p",
          text: "With Instaboti the first version takes about 2 minutes. You need an Instagram professional (Business or Creator) account.",
        },
        {
          type: "steps",
          items: [
            {
              title: "Sign up for free",
              body: "Create an Instaboti account. It is free to start and needs no credit card.",
            },
            {
              title: "Connect your salon's Instagram",
              body: "Log in on Instagram's own screen and approve access to messages and comments. Instaboti never asks for your Instagram password.",
            },
            {
              title: "Add your services, prices and policies",
              body: "Paste your website or booking page, or type your service menu with from-prices and durations, your booking link, deposit and cancellation rules, address and opening hours.",
            },
            {
              title: "Set triggers and handover",
              body: "DM replies are on from the start. Add a **BOOK** comment keyword on your best transformation Reel, switch on story replies, and tell the bot to pass photo quotes and complaints to you.",
            },
            {
              title: "Test it and go live",
              body: "From a second account, ask for a price, a Saturday slot, the deposit rule and a quote with a photo. Fix any wrong answer, then switch it on.",
            },
          ],
        },
        {
          type: "cta",
          title: "Give your salon a receptionist on Instagram",
          text: "Instaboti answers price, availability and policy DMs and sends your booking link while you work. Free to start, about 2 minutes to set up, no credit card.",
        },
      ],
    },
    {
      id: "examples",
      heading: "What should a salon chatbot say? 6 example messages",
      blocks: [
        {
          type: "examples",
          items: [
            {
              label: "DM after someone comments BOOK",
              text: "Hi! ✨ This is Velvet Room's automated assistant. Balayage starts at $180 (2.5 to 3.5 hours, price depends on length).\nBook any free slot here: [booking link]\nWant a quick consultation first? Just say so.",
            },
            {
              label: "Price that depends on the client",
              text: "Colour prices depend on your hair's length and history, so here are our from-prices:\nRoots: from $75\nFull colour: from $110\nBalayage: from $180\nSend a photo of your hair and a stylist will give you an exact quote.",
            },
            {
              label: "Deposit and cancellation policy",
              text: "To book, we take a $30 deposit that comes off your final bill. You can move or cancel for free up to 24 hours before. Later cancellations and no-shows keep the deposit.",
            },
            {
              label: "Collecting a booking request",
              text: "I can pass a request to the team. Please send:\n1. The service\n2. Two or three days and times that suit you\n3. Your name and phone number\nThey'll confirm here as soon as they're between clients.",
            },
            {
              label: "Bridal enquiry (makeup artist)",
              text: "Congratulations! 💍 For a bridal quote, please tell me the wedding date, the venue or city, how many people need makeup, the ready-by time, and whether you'd like a trial.",
            },
            {
              label: "Handover for a photo quote",
              text: "Thanks for the photo! A stylist needs to look at this one to quote it properly. I've passed it on and they'll reply here today.",
            },
          ],
        },
        {
          type: "p",
          text: "More ready-made replies, including welcome and away messages, are in our [Instagram auto reply message examples](/blog/instagram-auto-reply-message-examples).",
        },
      ],
    },
    {
      id: "rules-and-tips",
      heading: "What rules and good practices apply?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Only reply to people who contacted you.** Meta's rules let a bot answer DMs, comments and story replies, not message people who never wrote.",
            "**24-hour window.** The bot can reply and follow up for 24 hours after the client's last message. A person on your team can answer up to 7 days later.",
            "**Say it's automated.** One line at the start is enough, and clients appreciate knowing a person can step in.",
            "**Keep prices current.** Update the bot the same day you change your price list, or it will quote old prices.",
            "**Don't let it give treatment advice.** Skin reactions, scalp problems and medical questions go to a professional.",
          ],
        },
        {
          type: "p",
          text: "Meta's full rules, with sources, are in [how to make an Instagram chatbot](/blog/how-to-make-instagram-chatbot).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is an AI receptionist for a salon?",
      a: "It is an AI chatbot that answers your clients' messages the way a front-desk receptionist would: prices, availability, policies, location and booking. On Instagram it works inside your DMs, comments and story replies.",
    },
    {
      q: "Can an Instagram chatbot book salon appointments?",
      a: "Yes. The usual setup sends your booking app's link so clients choose a free slot themselves. If you book by hand, the bot collects the service, preferred times, name and phone for you to confirm.",
    },
    {
      q: "Does it work with my booking app?",
      a: "Instaboti sends the booking link you add, so clients book in the app you already use and keep getting its reminders.",
    },
    {
      q: "Can the chatbot quote prices that depend on hair length or nail art?",
      a: "It quotes from-prices and explains what changes the price. For an exact quote based on a photo, set it to hand the chat to a stylist.",
    },
    {
      q: "Will clients know they're talking to a bot?",
      a: "They should. Meta requires bot disclosure where the law requires it and recommends it everywhere, and a short \"automated assistant\" line plus a quick way to reach a person keeps trust high.",
    },
    {
      q: "Is there a free AI receptionist for salons on Instagram?",
      a: "Instaboti is free to start with no credit card, so you can set up and test your salon's AI receptionist in about 2 minutes before paying anything.",
    },
  ],
  sources: [
    { label: "Instagram Help Center: Add action buttons to your business profile (Book now)", url: "https://help.instagram.com/122793804938499" },
    { label: "Meta: Messenger Platform and IG Messaging API policy (messaging windows, bot disclosure)", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
    { label: "Meta: Instagram Platform overview", url: "https://developers.facebook.com/docs/instagram-platform/overview" },
  ],
  related: ["instagram-chatbot-for-restaurants", "instagram-comment-to-dm-automation"],
};
