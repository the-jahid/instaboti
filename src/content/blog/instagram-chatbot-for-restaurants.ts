import type { Post } from "@/lib/blog";

export const restaurants: Post = {
  slug: "instagram-chatbot-for-restaurants",
  title: "Instagram Chatbot for Restaurants, Cafés and Bakeries: Menus, Bookings and Orders in DMs",
  metaTitle: "Instagram Chatbot for Restaurants, Cafés & Bakeries",
  description:
    "How an AI chatbot answers menu, hours, booking and order DMs for restaurants, cafés and bakeries, sends the menu from comments, and hands allergy questions to staff.",
  tag: "Industry",
  published: "2026-11-14",
  updated: "2026-11-14",
  keywords: [
    "instagram chatbot for restaurants",
    "ai chatbot for restaurants",
    "chatbot for restaurants",
    "instagram for restaurants",
    "instagram marketing for restaurants",
    "instagram reservation button",
    "instagram food order",
    "instagram for cafe",
    "instagram for bakery",
  ],
  answer:
    "A restaurant uses an Instagram chatbot to answer the DMs it gets all day (menu, prices, opening hours, location, parking, \"table for four tonight?\", \"do you deliver?\", \"can you make a cake for Saturday?\") within seconds, including during the dinner rush and after closing. The bot sends the menu or booking link, collects reservation and cake-order details for staff to confirm, and passes allergy questions and complaints to a person. With Instaboti a free first version is running in about 2 minutes: connect Instagram, paste your menu or website, switch it on.",
  takeaways: [
    "Restaurant DMs are repetitive: menu, hours, location, bookings, delivery, events. A chatbot answers them instantly so staff can stay on the floor.",
    "Instagram's profile action buttons (Book now, Reserve, Order food) send people to a partner service, and only one button shows at a time. The DM is where the questions still land.",
    "For bookings, the bot either sends your reservation link or collects date, time, party size and name for staff to confirm. It should never confirm a table it can't see.",
    "Allergy questions should be answered only from your written allergen information, or handed to a person. A bot must never guess.",
    "Meta allows one private reply per comment, so a keyword such as MENU under a food Reel can send the menu by DM.",
  ],
  howToName: "How to set up an Instagram chatbot for a restaurant",
  sections: [
    {
      id: "what-people-dm-restaurants",
      heading: "What do people DM restaurants about on Instagram?",
      blocks: [
        {
          type: "p",
          text: "Instagram is often the first place people find a restaurant, café or bakery: a friend shares a Reel, they tap the profile and send a message. The questions are almost always the same, and they arrive when the team is busiest.",
        },
        {
          type: "table",
          caption: "Typical restaurant DMs and how an AI chatbot answers",
          head: ["Topic", "Example message", "How the chatbot answers"],
          rows: [
            ["Menu and prices", "\"Do you have a menu? How much is the brunch?\"", "Sends the menu link or the prices you listed"],
            ["Hours and location", "\"Are you open Monday? Where do I park?\"", "Gives opening hours, address, map link and parking notes"],
            ["Bookings", "\"Table for 4 tonight at 8?\"", "Sends the reservation link, or collects the details for staff to confirm"],
            ["Delivery and takeaway", "\"Do you deliver to Downtown?\"", "Lists your delivery areas and the apps or link you use"],
            ["Diet", "\"Any vegan options? Is it halal?\"", "Answers from your menu notes and certifications"],
            ["Allergies", "\"Does the pesto have nuts?\"", "Quotes your written allergen chart, or hands over to staff"],
            ["Events and groups", "\"Can we book the place for a birthday of 30?\"", "Collects date, size and budget, then passes it to the manager"],
            ["Custom orders (bakeries)", "\"Can you make a 2 kg chocolate cake for Saturday?\"", "Checks your lead time, collects the order details and hands over for the deposit"],
          ],
        },
        {
          type: "p",
          text: "None of these needs a chef's judgement except allergies and large events, and the bot can hand both to a person. Everything else is copy-and-paste work that a chatbot does in seconds.",
        },
      ],
    },
    {
      id: "instagram-buttons-vs-chatbot",
      heading: "Do Instagram's Reserve and Order Food buttons replace a chatbot?",
      blocks: [
        {
          type: "p",
          text: "No, they do different jobs. Instagram lets a business profile show an action button such as **Book now**, **Reserve** or **Order food**, connected to a partner booking or ordering service. Instagram's Help Center says only one action button can be shown at a time and that the number of partner providers is limited. Instagram also added food order stickers for Stories in April 2020, which open the partner's ordering site.",
        },
        {
          type: "p",
          text: "Those buttons work for people who already know what they want. Everyone else sends a message first: \"Is the terrace open?\", \"Do you have high chairs?\", \"Can I bring a cake?\". A chatbot answers those messages and then sends the same booking or ordering link your button uses, so both paths end in the same place.",
        },
      ],
    },
    {
      id: "bookings",
      heading: "How does a chatbot handle table reservations?",
      blocks: [
        {
          type: "p",
          text: "There are two good ways, and which one you choose depends on whether you use a booking system.",
        },
        {
          type: "table",
          caption: "Two ways a restaurant chatbot can handle bookings",
          head: ["", "You use a booking system", "You take bookings by hand"],
          rows: [
            ["What the bot does", "Answers questions, then sends your reservation link", "Collects date, time, party size, name, phone and occasion"],
            ["Who confirms", "The booking system, instantly", "A staff member replies to confirm"],
            ["What the bot says", "\"Here's our booking page, pick any free slot\"", "\"Thanks! The team will confirm your table here within the hour\""],
            ["Risk to avoid", "None, the system knows the free tables", "The bot must never say \"booked\" before staff confirm"],
          ],
        },
        {
          type: "note",
          title: "Never let the bot confirm a table it can't see",
          text: "A chatbot without access to your booking book doesn't know which tables are free. Write in its instructions that it collects requests and that staff confirm them. A promised table that doesn't exist is worse than a slow reply.",
        },
      ],
    },
    {
      id: "cafes-and-bakeries",
      heading: "How do cafés and bakeries use an Instagram chatbot?",
      blocks: [
        {
          type: "h3",
          text: "Bakeries and home bakers: custom cake orders",
        },
        {
          type: "p",
          text: "Custom cakes are sold almost entirely in DMs, and every order needs the same details. The bot asks for them one at a time and checks your rules (for example, \"custom cakes need 3 days' notice\").",
        },
        {
          type: "ol",
          items: [
            "Date and time of pickup or delivery",
            "Number of servings or weight",
            "Flavour and filling",
            "Design: theme, colours and a reference photo",
            "Message on the cake",
            "Pickup or delivery address",
            "Name and phone number, then a handover to you for the price and deposit",
          ],
        },
        {
          type: "h3",
          text: "Cafés: the quick questions",
        },
        {
          type: "p",
          text: "Cafés get short, frequent questions: opening hours, Wi-Fi, laptop policy, plant milks, pet-friendly seating, event nights. Put the answers in once and the bot handles them all day. Add a comment keyword such as **MENU** under your most-watched Reel so new followers get the menu by DM.",
        },
      ],
    },
    {
      id: "setup",
      heading: "How do you set up an Instagram chatbot for a restaurant in 2 minutes?",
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
              title: "Connect your restaurant's Instagram",
              body: "Log in on Instagram's own screen and approve access to messages and comments. You never type your Instagram password into Instaboti.",
            },
            {
              title: "Add your menu and basics",
              body: "Paste your website or menu link, or type the basics: opening hours, address, parking, delivery areas, booking link or booking rules, and dietary notes. Add your allergen chart only if it is complete and current.",
            },
            {
              title: "Set your triggers and handover",
              body: "Replies to DMs are on from the start. Add a **MENU** comment keyword on a popular Reel, switch on story replies, and tell the bot to pass allergies, complaints and large-group bookings to staff.",
            },
            {
              title: "Test it and go live",
              body: "From a second account, ask for a table, a vegan dish, the parking and a cake order. Fix any wrong answer, then switch it on.",
            },
          ],
        },
        {
          type: "p",
          text: "Update the bot when the menu, hours or prices change, especially on holidays. The bot only knows what you tell it.",
        },
        {
          type: "cta",
          title: "Put your restaurant's DMs on autopilot",
          text: "Instaboti answers menu, hours, booking and order questions on Instagram while you serve. Free to start, about 2 minutes to set up, no credit card.",
        },
      ],
    },
    {
      id: "examples",
      heading: "What should a restaurant chatbot say? 6 example messages",
      blocks: [
        {
          type: "p",
          text: "Copy these and change the details to your place. Keep them short: people read DMs on the move.",
        },
        {
          type: "examples",
          items: [
            {
              label: "DM after someone comments MENU",
              text: "Hi! 🍝 This is Casa Lume's automated assistant. Here's our full menu: [menu link]\nWe're open Tue to Sun, 12 to 11 pm. Want to book a table?",
            },
            {
              label: "Collecting a booking request",
              text: "Happy to help with a table! Please send:\n1. Date and time\n2. Number of people\n3. Name and phone number\n4. Any occasion or high chair needed?\nOur team will confirm here within the hour.",
            },
            {
              label: "Sending the booking link",
              text: "You can see free tables and book in a few seconds here: [booking link]\nFor groups over 10, message us and the manager will help.",
            },
            {
              label: "Delivery question",
              text: "We deliver within 5 km through our own website and the major delivery apps. Order here: [order link]\nTakeaway orders by phone are ready in about 20 minutes.",
            },
            {
              label: "Allergy question (handover)",
              text: "Thanks for asking. For allergies we want a person from the kitchen to answer you, so I've passed your question to the team. They'll reply here shortly. Please also tell your server when you order.",
            },
            {
              label: "Custom cake enquiry",
              text: "We'd love to make your cake! 🎂 Custom cakes need 3 days' notice. Please tell me the date, number of servings, flavour, design idea and the message on top, and we'll send you the price.",
            },
          ],
        },
      ],
    },
    {
      id: "rules",
      heading: "What Instagram rules apply to a restaurant chatbot?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Reply only to people who contacted you.** A DM, a comment or a story reply opens the conversation. Bots can't message people who only liked a post.",
            "**24 hours to reply.** After the guest's last message, automated replies and follow-ups are allowed for 24 hours. A staff member can answer up to 7 days later.",
            "**One private reply per comment, within 7 days.** A MENU keyword sends one DM per comment.",
            "**Say it's automated.** Meta requires bot disclosure where the law requires it and recommends it everywhere.",
          ],
        },
        {
          type: "p",
          text: "The full list, with sources, is in [how to make an Instagram chatbot](/blog/how-to-make-instagram-chatbot). For comment keywords, see the [comment-to-DM guide](/blog/instagram-comment-to-dm-automation).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can an Instagram chatbot take restaurant reservations?",
      a: "Yes, in one of two ways: it sends your online booking link, or it collects date, time, party size, name and phone for staff to confirm. Without access to your booking system it should not confirm a table itself.",
    },
    {
      q: "Can the chatbot take food orders on Instagram?",
      a: "It can answer menu questions and send your ordering link, or collect a takeaway or cake order in the chat for staff to confirm. Payment happens through your usual method.",
    },
    {
      q: "Can it answer allergy questions?",
      a: "Only from a complete, current allergen chart that you add yourself. For anything not on it, the safe setup is to hand the question to a person. A chatbot should never guess about allergens.",
    },
    {
      q: "Does it reply when the restaurant is closed?",
      a: "Yes. It answers 24/7, which is when many people plan where to eat. Booking requests made at night wait for staff to confirm in the morning.",
    },
    {
      q: "Do I still need Instagram's Reserve or Order Food button?",
      a: "They work well together. The button serves people who already know what they want, and the chatbot answers everyone who messages first, then sends the same link.",
    },
    {
      q: "How much does a restaurant chatbot for Instagram cost?",
      a: "Instaboti is free to start with no credit card. You can set up and test your restaurant's chatbot in about 2 minutes before paying anything.",
    },
  ],
  sources: [
    { label: "Instagram Help Center: Add action buttons to your business profile (Book now, Reserve, Order food)", url: "https://help.instagram.com/122793804938499" },
    { label: "Instagram: How to support small businesses during COVID-19 (food order stickers, 15 April 2020)", url: "https://about.instagram.com/blog/announcements/how-to-support-small-businesses-during-covid-19" },
    { label: "Meta: Messenger Platform and IG Messaging API policy", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
  ],
  related: ["instagram-chatbot-for-salons", "instagram-auto-reply-message-examples"],
};
