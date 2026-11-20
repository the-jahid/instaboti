import type { Post } from "@/lib/blog";

export const carDealerships: Post = {
  slug: "instagram-chatbot-for-car-dealerships",
  title: "Instagram Chatbot for Car Dealerships: How US Dealers Turn DMs and Comments into Test Drives",
  metaTitle: "Instagram Chatbot for Car Dealerships (US Guide)",
  description:
    "How US car dealers use an Instagram AI chatbot to answer \"still available?\" DMs, book test drives, collect trade-ins and hand hot leads to sales.",
  tag: "Industry",
  published: "2026-11-20",
  updated: "2026-11-20",
  keywords: [
    "instagram chatbot for car dealerships",
    "ai chatbot for car dealership",
    "ai receptionist for car dealerships",
    "ai for car dealerships",
    "car dealership chatbot",
    "how to sell cars on instagram",
    "car dealers on instagram",
    "car dealership instagram",
    "instagram dm automation for car dealers",
  ],
  answer:
    "For a US car dealership, an Instagram chatbot answers every \"still available?\", \"price?\" and \"do you take trade-ins?\" DM or comment within seconds, sends the vehicle's page on your website, books a test drive and collects trade-in details, then hands the lead to a salesperson with the conversation attached. It never promises financing, quotes an APR or asks for a Social Security number. Speed and the handoff decide the sale: Pied Piper's 2026 study of 3,290 US dealership websites found that the biggest risk in dealer automation is the handoff from AI to staff. With Instaboti a free first version takes about 2 minutes to set up.",
  takeaways: [
    "A walkaround Reel brings a burst of \"price?\" and \"available?\" comments. Comment-to-DM sends each person the vehicle page and a test-drive link in seconds.",
    "Inventory changes daily, so the bot should send the vehicle page and say a person will confirm the car is still on the lot, instead of promising it is.",
    "Pied Piper's 2026 study found the weakest point of dealer automation is the handoff to staff. Pass every ready buyer to a named salesperson with the details already collected.",
    "Keep payments and APRs out of public replies. Under federal Truth in Lending rules, an ad that states a monthly payment or down payment must also give more terms, such as the APR for a loan or the total due at signing for a lease.",
    "Never collect Social Security numbers or dates of birth in DMs. The FTC says most dealers that finance or lease cars are covered by its Safeguards Rule, so credit applications belong on your secure site.",
  ],
  howToName: "How to set up an Instagram chatbot for a car dealership",
  sections: [
    {
      id: "why-dealers-lose-instagram-leads",
      heading: "Why do car dealers lose Instagram leads?",
      blocks: [
        {
          type: "p",
          text: "Because Instagram leads fall between teams. Your BDC answers website leads and phone calls, your salespeople are on the lot, and the Instagram account is run by marketing or an agency. A walkaround Reel of a new arrival gets forty comments asking \"price?\" and a dozen DMs asking if it's still available, and nobody owns them.",
        },
        {
          type: "p",
          text: "Dealers have learned how much speed matters on their websites. Pied Piper's Internet Lead Effectiveness study sends mystery-shopper inquiries to dealership websites every year. Its 2026 results:",
        },
        {
          type: "table",
          caption: "Pied Piper PSI Internet Lead Effectiveness study, 2026",
          head: ["Finding", "Result"],
          rows: [
            ["Dealership websites tested", "3,290, all major brands"],
            ["Industry average score", "71 out of 100, up from 65 in 2025"],
            ["Dealers giving what the study calls a \"perfect response\" (fast, through more than one channel)", "51%, double the share of five years earlier"],
            ["Where the study found the greatest risk", "The handoffs between systems and from AI to dealership staff"],
          ],
        },
        {
          type: "p",
          text: "The study measures website inquiries, not Instagram DMs. But it shows what shoppers now expect from a dealer: a fast answer, then a real person who picks up the conversation without making them start again.",
        },
      ],
    },
    {
      id: "what-it-handles",
      heading: "What can an Instagram chatbot do for a car dealership?",
      blocks: [
        {
          type: "table",
          caption: "Dealership DMs an Instagram AI chatbot can handle, and the ones it should pass on",
          head: ["Shopper asks", "What the chatbot does", "What you give it"],
          rows: [
            ["\"Is this still available?\"", "Sends the vehicle's page and says a salesperson will confirm it's on the lot", "Links to your inventory and vehicle pages"],
            ["\"What's the price?\"", "Gives the advertised price from your website, with the link", "Your pricing and fee policy"],
            ["\"Do you take trade-ins?\"", "Collects year, make, model, mileage, condition and photos for an appraisal", "Your trade-in process"],
            ["\"Can I get financed with bad credit?\"", "Doesn't promise approval. Sends your secure credit application link or passes to finance", "Credit application link"],
            ["\"Do you have a [model] in [color]?\"", "Sends the inventory search link, collects what they want and passes it to sales", "Inventory search link"],
            ["\"Can I test drive it Saturday?\"", "Collects day, time, name and phone number for a salesperson to confirm", "Test-drive rules and hours"],
            ["\"I need an oil change\"", "Sends the service scheduler link", "Service booking link"],
            ["\"Is the price negotiable?\"", "Hands the chat to a salesperson", "A handover rule for negotiation"],
          ],
        },
      ],
    },
    {
      id: "test-drive-flow",
      heading: "How does an Instagram chatbot book a test drive?",
      blocks: [
        {
          type: "ol",
          items: [
            "A shopper comments a keyword such as **AVAILABLE** on a walkaround Reel, or sends a DM about a car.",
            "The bot replies with the vehicle's page and asks one question: are they looking to test drive it, or do they want more details first?",
            "For a test drive, it asks for a preferred day and time, a name and a phone number, and asks whether a salesperson may call or text them.",
            "It passes the request to a named salesperson, with the car and the whole conversation, to confirm the car is still there and lock in the time.",
            "The salesperson confirms in the same DM thread. A person can reply for up to 7 days after the shopper's last message.",
          ],
        },
        {
          type: "note",
          title: "Running click-to-Direct ads?",
          text: "When a conversation starts from a click on a click-to-Direct ad, Meta allows replies for up to 7 days instead of the usual 24 hours. That gives the bot and your team more time to follow up on ad leads.",
        },
      ],
    },
    {
      id: "price-financing-trade-ins",
      heading: "What should the chatbot say about price, financing and trade-ins?",
      blocks: [
        {
          type: "h3",
          text: "Price",
        },
        {
          type: "p",
          text: "The bot should quote only the price on your website, with the same fees and conditions. The FTC's CARS Rule was vacated by the Fifth Circuit on January 27, 2025, but the FTC and state attorneys general still act against deceptive dealer pricing case by case, and many states have their own dealer advertising rules. If the bot and your website ever disagree, the website wins: tell the bot to send the link.",
        },
        {
          type: "h3",
          text: "Monthly payments and APRs",
        },
        {
          type: "p",
          text: "Keep them out of public comment replies and canned messages. Under the Truth in Lending Act, an ad that states a monthly payment or a down payment must also disclose further terms: for a loan, Regulation Z requires the down payment, the repayment terms and the APR; for a lease, Regulation M requires stating that it is a lease, the total due at signing and other terms. Let your finance team talk numbers with each shopper.",
        },
        {
          type: "h3",
          text: "Credit applications",
        },
        {
          type: "p",
          text: "Never let the bot ask for a Social Security number, date of birth or income in Instagram. The FTC's guidance says most dealers that finance or lease cars are covered by the Gramm-Leach-Bliley **Safeguards Rule**, which requires a written information security program. The bot sends your secure credit application link instead, and never promises approval.",
        },
        {
          type: "h3",
          text: "Trade-ins",
        },
        {
          type: "p",
          text: "The bot collects the details an appraiser needs (year, make, model, trim, mileage, condition, photos and whether there's a loan on it) and passes them on. It never gives a value. A number from a bot that the appraiser can't match loses the deal.",
        },
      ],
    },
    {
      id: "by-dealer-type",
      heading: "How does it work for new, used and service departments?",
      blocks: [
        {
          type: "h3",
          text: "New-car stores",
        },
        {
          type: "p",
          text: "Shoppers ask about incoming inventory, allocations and factory orders. Give the bot your rules for each, and let it collect the exact build someone wants so a salesperson can follow up.",
        },
        {
          type: "h3",
          text: "Used-car and independent dealers",
        },
        {
          type: "p",
          text: "Every car is one of a kind and can sell in hours. Keep the bot pointed at your live inventory pages, tell it to say that availability is confirmed by a person, and let it offer similar cars when one is gone.",
        },
        {
          type: "h3",
          text: "Service and parts",
        },
        {
          type: "p",
          text: "Service questions are easy wins: send the scheduler link, hours and loaner or shuttle rules. For recall questions, the bot can point owners to NHTSA's free recall lookup by VIN at nhtsa.gov/recalls, then offer a service appointment.",
        },
        {
          type: "h3",
          text: "Spanish-speaking shoppers",
        },
        {
          type: "p",
          text: "Instaboti replies in the language the customer writes in, so a shopper who messages in Spanish gets the vehicle details and test-drive questions in Spanish. Make sure a Spanish-speaking salesperson picks up the handoff when you have one.",
        },
      ],
    },
    {
      id: "setup",
      heading: "How do you set up a dealership chatbot on Instagram in 2 minutes?",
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
              title: "Connect your dealership's Instagram",
              body: "Log in on Instagram's own screen and approve access to messages and comments. Instaboti never asks for your Instagram password.",
            },
            {
              title: "Add your inventory links, prices and policies",
              body: "Paste your website and inventory search page, plus your test-drive rules, trade-in process, secure credit application link, service scheduler, address and hours.",
            },
            {
              title: "Set triggers, limits and handover",
              body: "Add an **AVAILABLE** comment keyword on walkaround Reels and switch on story replies. Tell the bot never to quote APRs, promise approval, value a trade-in or ask for an SSN, and to pass negotiation and ready buyers to sales.",
            },
            {
              title: "Test it and go live",
              body: "From a second account, ask about a car, a Saturday test drive, a trade-in, bad-credit financing and a discount. Fix any wrong answer, then switch it on.",
            },
          ],
        },
        {
          type: "cta",
          title: "Answer every car DM in seconds",
          text: "Instaboti replies to Instagram DMs and comments, books test drives and hands ready buyers to your sales team. Free to start, about 2 minutes to set up, no credit card.",
        },
      ],
    },
    {
      id: "examples",
      heading: "What should a dealership chatbot say? 6 example messages",
      blocks: [
        {
          type: "examples",
          items: [
            {
              label: "DM after someone comments AVAILABLE",
              text: "Hi! 🚗 This is [Dealership name]'s automated assistant. Here's the full listing for this [year make model]: [vehicle page link]\nWould you like to book a test drive? A salesperson will confirm it's still on the lot.",
            },
            {
              label: "Price question",
              text: "The advertised price is on the listing here: [vehicle page link]. [What the price includes, and what's added, such as tax, title and registration.] Want a salesperson to put the numbers together for you?",
            },
            {
              label: "Trade-in",
              text: "Happy to look at your trade! Please send the year, make, model, mileage and a few photos, and tell me if there's a loan on it. Our appraiser will get back to you with a number.",
            },
            {
              label: "Financing question",
              text: "Our finance team can go over your options with you. For your privacy, please don't send personal details here. You can apply securely on our website: [credit application link]",
            },
            {
              label: "Booking a test drive",
              text: "Great choice! What day and time suit you, and what's your name and the best number to reach you? Is it OK for a salesperson to call or text you to confirm?",
            },
            {
              label: "Handover to sales",
              text: "Thanks! I've passed this to [Salesperson name] on our team. They'll confirm the car is here and reply in this chat shortly.",
            },
          ],
        },
        {
          type: "p",
          text: "How the comment keyword turns into a DM is explained in [Instagram comment-to-DM automation](/blog/instagram-comment-to-dm-automation).",
        },
      ],
    },
    {
      id: "us-rules",
      heading: "What US rules apply to a dealership chatbot on Instagram?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Meta's messaging rules.** A bot may only reply to people who messaged you, commented or replied to your Story. It can reply for 24 hours after the shopper's last message (7 days after a click-to-Direct ad), and a person can answer up to 7 days later. Meta allows one private reply per comment, sent within 7 days.",
            "**Truth in Lending.** Payment and down-payment claims in ads trigger Regulation Z (loans) or Regulation M (leases) disclosures. Keep them out of automated public replies.",
            "**Safeguards Rule.** Customer financial information belongs in your secured systems, not in Instagram DMs.",
            "**Say it's automated.** California's BOT Act (Business and Professions Code section 17941) makes it unlawful to use a bot that misleads people in California about being a bot in order to sell goods. One line such as \"This is [Dealership name]'s automated assistant\" is enough.",
            "**Texting needs consent.** A phone number shared in a DM is not permission to send marketing texts. Ask clearly before a salesperson texts offers.",
          ],
        },
        {
          type: "p",
          text: "Meta's full platform rules, with sources, are in [how to make an Instagram chatbot](/blog/how-to-make-instagram-chatbot).",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "Can an Instagram chatbot sell cars?",
      a: "It sells the next step, not the car. It answers questions, sends vehicle pages, books test drives and collects trade-in details, then hands each ready buyer to a salesperson who confirms availability and talks numbers.",
    },
    {
      q: "Does the chatbot know my live inventory?",
      a: "It works from the information and links you give it, such as your inventory search and vehicle pages. Because cars sell fast, set it to say that a salesperson confirms availability rather than promising a car is on the lot.",
    },
    {
      q: "Can I send a DM to everyone who comments on a car post?",
      a: "Yes. Meta allows one private reply to each comment, sent within 7 days, so a keyword such as AVAILABLE can send every commenter the listing and a test-drive link.",
    },
    {
      q: "Can the chatbot give trade-in values or financing approvals?",
      a: "It shouldn't. It collects the trade-in details and photos for your appraiser and sends your secure credit application link. Values, approvals, payments and APRs come from your team.",
    },
    {
      q: "Does it reply to shoppers in Spanish?",
      a: "Yes. Instaboti replies in the language the shopper writes in, including Spanish.",
    },
    {
      q: "Is there a free AI chatbot for car dealerships on Instagram?",
      a: "Instaboti is free to start with no credit card, so you can set up and test your dealership's Instagram chatbot in about 2 minutes before paying anything.",
    },
  ],
  sources: [
    { label: "Business Wire: Infiniti dealers rank highest in 2026 web lead response study (Pied Piper PSI)", url: "https://www.businesswire.com/news/home/20260222379935/en" },
    { label: "eCFR: 12 CFR 1026.24, Advertising (Regulation Z)", url: "https://www.ecfr.gov/current/title-12/chapter-X/part-1026/subpart-C/section-1026.24" },
    { label: "CFPB: 12 CFR 1013.7, Advertising (Regulation M, consumer leasing)", url: "https://www.consumerfinance.gov/rules-policy/regulations/1013/7/" },
    { label: "FTC: GLB Safeguards Rule FAQs for auto dealers (2025)", url: "https://www.ftc.gov/system/files/ftc_gov/pdf/2025-GLB-Safeguards-FAQs-for-Auto-dealers.pdf" },
    { label: "Holland & Knight: Fifth Circuit strikes down FTC's auto retail rule (February 2025)", url: "https://hklaw.com/en/insights/publications/2025/02/fifth-circuit-strikes-down-ftcs-auto-retail-scam-rule" },
    { label: "NHTSA: Check for recalls by VIN", url: "https://www.nhtsa.gov/recalls" },
    { label: "California Business and Professions Code section 17941 (BOT Act)", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17941" },
    { label: "Meta: Messenger Platform and IG Messaging API policy (messaging windows, bot disclosure)", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
  ],
  related: ["instagram-chatbot-for-contractors", "instagram-comment-to-dm-automation"],
};
