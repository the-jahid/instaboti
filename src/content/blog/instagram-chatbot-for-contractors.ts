import type { Post } from "@/lib/blog";

export const contractors: Post = {
  slug: "instagram-chatbot-for-contractors",
  title: "Instagram Chatbot for Contractors: How US Home Service Businesses Book Estimates from DMs",
  metaTitle: "Instagram Chatbot for Contractors: AI Receptionist",
  description:
    "How US roofers, remodelers, HVAC, plumbing and cleaning companies use an Instagram AI chatbot to answer quote DMs, collect photos and book estimates.",
  tag: "Industry",
  published: "2026-11-20",
  updated: "2026-11-20",
  keywords: [
    "instagram chatbot for contractors",
    "ai receptionist for contractors",
    "ai receptionist for home services",
    "ai chatbot for contractors",
    "ai receptionist for roofing companies",
    "ai receptionist for hvac",
    "instagram for contractors",
    "home services instagram",
    "roofing instagram",
    "hvac instagram",
  ],
  answer:
    "For a US contractor or home service business, an Instagram chatbot works as an AI receptionist for your DMs. It answers \"how much for a new roof?\", \"do you work in my area?\" and \"are you licensed and insured?\" within seconds, checks the ZIP code against your service area, collects photos, the job details and the best time to call, and books an estimate or passes a complete request to your office. Emergencies such as a gas smell or flooding go straight to a phone call. Speed wins jobs: in a Harvard Business Review study of 2,241 US companies, firms that contacted a web lead within an hour were nearly seven times as likely to qualify it as firms that waited longer. With Instaboti a free first version takes about 2 minutes to set up.",
  takeaways: [
    "Contractors get DMs while they're on a roof or under a sink. An AI receptionist replies in seconds, before the homeowner messages the next company.",
    "The bot asks for the ZIP code, job type, photos and timing, so your estimator gets a complete request instead of \"how much?\"",
    "Give price ranges only where you can stand behind them, and let the bot say the final price comes after an on-site estimate.",
    "Gas smells, flooding and electrical hazards never get a booking link. The bot tells people to get safe, call 911 or the utility where needed, and call your emergency line.",
    "In California, contractor ads must show the CSLB license number, including online. Texas bans contractors from offering to waive a homeowner's insurance deductible, and the FTC's Cooling-Off Rule gives buyers 3 days to cancel most in-home sales of $25 or more.",
  ],
  howToName: "How to set up an Instagram chatbot for a contractor",
  sections: [
    {
      id: "why-contractors-miss-leads",
      heading: "Why do contractors miss Instagram leads?",
      blocks: [
        {
          type: "p",
          text: "Because Instagram works as your portfolio, and the people who see it message you while you're working. A before-and-after kitchen Reel or a time-lapse of a roof replacement gets saved and shared in the evening, and the DMs arrive the next morning while your crew is on a job site and the office is answering the phone.",
        },
        {
          type: "p",
          text: "Homeowners rarely wait. Most message two or three companies and go with the first one that answers clearly. The research on lead speed is old but consistent. In \"The Short Life of Online Sales Leads\" (Harvard Business Review, 2011), researchers sent test inquiries to 2,241 US companies:",
        },
        {
          type: "table",
          caption: "Findings from HBR's study of online lead response (2011)",
          head: ["Finding", "Number"],
          rows: [
            ["Companies that responded within one hour", "37%"],
            ["Companies that never responded", "23%"],
            ["Likelihood of qualifying a lead when contacted within an hour, compared with an hour later", "Nearly 7x"],
            ["Compared with waiting 24 hours or more", "More than 60x"],
          ],
        },
        {
          type: "p",
          text: "The study covered web leads across industries, not Instagram DMs, so treat it as a direction rather than a promise. For a contractor the lesson is simple: the first useful reply books most of the estimates.",
        },
      ],
    },
    {
      id: "what-it-handles",
      heading: "What can an AI receptionist answer for a contractor?",
      blocks: [
        {
          type: "table",
          caption: "Home service DMs an Instagram AI chatbot can handle",
          head: ["Homeowner asks", "What the chatbot does", "What you give it"],
          rows: [
            ["\"How much for a new roof / a bathroom remodel?\"", "Gives your typical range, explains what changes it and offers an estimate", "Price ranges you're happy to share"],
            ["\"Do you work in [town]?\"", "Checks the ZIP code or town against your service area", "Your service area as a ZIP or town list"],
            ["\"Are you licensed and insured?\"", "Gives your license number and insurance statement", "License numbers and insurance wording"],
            ["\"Can you come out this week?\"", "Sends the booking link, or collects preferred days and times", "Booking link or scheduling rules"],
            ["\"Is the estimate free?\"", "Explains free estimates or your diagnostic or trip fee", "Your estimate and fee policy"],
            ["\"Do you offer financing?\"", "Explains the options you offer and sends the link", "Financing details"],
            ["\"Can you look at this?\" with a photo", "Collects photos and details and passes them to your estimator", "A handover rule for photo quotes"],
            ["\"What's your warranty?\"", "Explains workmanship and manufacturer warranties as you describe them", "Warranty terms"],
          ],
        },
      ],
    },
    {
      id: "estimate-flow",
      heading: "How does the chatbot turn a DM into a booked estimate?",
      blocks: [
        {
          type: "ol",
          items: [
            "**Job type.** Repair, replacement, new install, remodel or recurring service.",
            "**Service area.** The ZIP code or town. Outside your area, the bot says so politely, so nobody waits for a callback that never comes.",
            "**Photos and details.** For example the roof's age and any leaks, the HVAC system's age and symptoms, or the room size and finish level for a remodel.",
            "**Timing and budget.** How soon they need it, and a rough budget if they're comfortable sharing it.",
            "**Contact details.** Name, address and phone number, and whether you may call or text them.",
            "**Book it.** The bot sends your booking link or passes the complete request to your office to schedule the estimate.",
          ],
        },
        {
          type: "p",
          text: "Your estimator then calls someone who has already sent photos and answered the basics, instead of starting with \"so what did you need?\"",
        },
      ],
    },
    {
      id: "by-trade",
      heading: "How does it work for roofing, HVAC, plumbing, remodeling, landscaping and cleaning?",
      blocks: [
        {
          type: "h3",
          text: "Roofing",
        },
        {
          type: "p",
          text: "After a storm, the DMs are about damage and insurance. Let the bot collect the address, photos and the insurance status, and pass them to your team. It should never promise that insurance will pay or offer to cover a deductible: the Texas Department of Insurance says it is illegal in Texas for a contractor to offer to waive, rebate or absorb a policyholder's deductible, and other states have their own rules.",
        },
        {
          type: "h3",
          text: "HVAC and plumbing",
        },
        {
          type: "p",
          text: "Separate emergencies from booked work. \"No heat\", \"no AC\", burst pipes and leaks go straight to your emergency line. Routine work gets the booking link, your diagnostic or trip fee, and questions about the system's age and brand. A gas smell gets the safety message below, nothing else.",
        },
        {
          type: "h3",
          text: "Remodeling",
        },
        {
          type: "p",
          text: "Kitchens and baths start with budget and scope. The bot can share your typical ranges by finish level, explain how your design consultation works and book it. If you sell during in-home visits, remember the FTC's Cooling-Off Rule (see the rules section below).",
        },
        {
          type: "h3",
          text: "Landscaping and lawn care",
        },
        {
          type: "p",
          text: "Recurring service is priced by property size and frequency. Have the bot ask for the address, lot size and the services wanted, and explain your seasonal schedule.",
        },
        {
          type: "h3",
          text: "House cleaning",
        },
        {
          type: "p",
          text: "Cleaning is often priced by bedrooms, bathrooms and frequency, so the bot can quote exact prices from your table and send the booking link straight away.",
        },
      ],
    },
    {
      id: "setup",
      heading: "How do you set up a contractor chatbot on Instagram in 2 minutes?",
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
              title: "Connect your company's Instagram",
              body: "Log in on Instagram's own screen and approve access to messages and comments. Instaboti never asks for your Instagram password.",
            },
            {
              title: "Add your services, area and policies",
              body: "Paste your website, or type your services, price ranges, service-area ZIP codes, license numbers, estimate and fee policy, financing, warranty, booking link and hours.",
            },
            {
              title: "Set triggers, emergencies and handover",
              body: "Add a **QUOTE** comment keyword on your best project Reels and switch on story replies. Write your emergency message, and tell the bot to pass photo quotes and insurance claims to your office.",
            },
            {
              title: "Test it and go live",
              body: "From a second account, ask for a price, give a ZIP code outside your area, send a photo, and say you smell gas. Check every answer, then switch it on.",
            },
          ],
        },
        {
          type: "cta",
          title: "Book estimates from your Instagram DMs",
          text: "Instaboti answers quote DMs, checks your service area and collects photos while your crew is on the job. Free to start, about 2 minutes to set up, no credit card.",
        },
      ],
    },
    {
      id: "examples",
      heading: "What should a contractor chatbot say? 6 example messages",
      blocks: [
        {
          type: "examples",
          items: [
            {
              label: "DM after someone comments QUOTE",
              text: "Hi! 👷 This is [Company name]'s automated assistant. Happy to help with an estimate. What's the job, and what's your ZIP code?",
            },
            {
              label: "ZIP code outside the service area",
              text: "Thanks! Unfortunately [town] is outside the area we serve, which covers [area]. We'd rather tell you now than keep you waiting. Good luck with the project!",
            },
            {
              label: "Licensed and insured",
              text: "Yes! We're licensed ([license type] #[number]) and insured ([insurance types, such as general liability and workers' comp]). We can send a certificate of insurance before we start.",
            },
            {
              label: "Collecting details for an estimate",
              text: "To get you an accurate estimate, please send:\n1. A few photos of the area\n2. Your address\n3. When you'd like the work done\n4. The best number to reach you, and whether we may call or text you",
            },
            {
              label: "Gas smell",
              text: "If you smell gas, please leave the house now and call 911 or your gas company from outside. Don't use light switches or anything that could make a spark. Once you're safe, call us at [emergency number].",
            },
            {
              label: "Financing question",
              text: "Yes, we offer financing on projects over $[amount] through [provider]. You can see the options and apply here: [link]. Our estimator can walk you through it too.",
            },
          ],
        },
        {
          type: "p",
          text: "More ready-made replies are in our [Instagram auto reply message examples](/blog/instagram-auto-reply-message-examples). How comment keywords turn into DMs is explained in [Instagram comment-to-DM automation](/blog/instagram-comment-to-dm-automation).",
        },
      ],
    },
    {
      id: "us-rules",
      heading: "What US rules apply to a contractor chatbot on Instagram?",
      blocks: [
        {
          type: "ul",
          items: [
            "**License numbers in ads.** The California Contractors State License Board (CSLB) requires contractors to include their license number in advertising, and says that includes online advertising. Other states have similar rules, so check with your licensing board and give the bot the same wording.",
            "**Insurance deductibles.** In Texas it is illegal for a contractor to offer to waive, rebate or absorb a homeowner's insurance deductible. Never let the bot hint at it anywhere.",
            "**The Cooling-Off Rule.** The FTC's rule gives buyers until midnight of the third business day to cancel most sales of $25 or more made at their home (and $130 or more at temporary locations). If you sign contracts during in-home visits, your paperwork must explain that right.",
            "**Meta's messaging rules.** A bot may only reply to people who messaged you, commented or replied to your Story. It can reply for 24 hours after the homeowner's last message, and a person on your team can answer up to 7 days later.",
            "**Say it's automated.** California's BOT Act (Business and Professions Code section 17941) makes it unlawful to use a bot that misleads people in California about being a bot in order to sell services. One line such as \"This is [Company name]'s automated assistant\" is enough.",
            "**Texting needs consent.** A phone number shared in a DM is not permission to send marketing texts. Ask clearly before you text offers or seasonal reminders.",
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
      q: "What is an AI receptionist for contractors?",
      a: "It is an AI chatbot that answers homeowners' messages the way your office would: prices, service area, licensing, financing, warranties and booking an estimate. On Instagram it works inside your DMs, comments and story replies.",
    },
    {
      q: "Can an Instagram chatbot give quotes?",
      a: "It can share the price ranges you give it and explain what changes the price. Exact quotes come from your estimator, and the bot collects the photos and details they need.",
    },
    {
      q: "Can the chatbot book estimates?",
      a: "Yes. It sends your booking link, or collects the job details, address, preferred times and phone number and passes a complete request to your office to schedule.",
    },
    {
      q: "What does the chatbot do with emergencies?",
      a: "It sends the homeowner straight to your emergency phone line. For a gas smell it tells them to leave the house and call 911 or the gas company from outside first.",
    },
    {
      q: "Does it work for roofers, HVAC, plumbers and cleaning companies?",
      a: "Yes. The setup is the same for every trade: you give the bot your services, area, prices and rules, and it asks the questions that matter for your type of job.",
    },
    {
      q: "Is there a free AI receptionist for contractors on Instagram?",
      a: "Instaboti is free to start with no credit card, so you can set up and test your company's Instagram AI receptionist in about 2 minutes before paying anything.",
    },
  ],
  sources: [
    { label: "Harvard Business Review: The Short Life of Online Sales Leads (March 2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
    { label: "CSLB: Stay up to date on CSLB advertising rules", url: "https://www2.cslb.ca.gov/Newsletter/2019-Spring/3-Advertising-Rules.asp" },
    { label: "Texas Department of Insurance: Roofing and insurance, know the law", url: "https://www.tdi.texas.gov/Consumer/storms/roofing-and-insurance-know-the-law.html" },
    { label: "FTC: Buyer's remorse, the FTC's Cooling-Off Rule may help", url: "https://consumer.ftc.gov/articles/buyers-remorse-ftcs-cooling-rule-may-help" },
    { label: "California Business and Professions Code section 17941 (BOT Act)", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17941" },
    { label: "Meta: Messenger Platform and IG Messaging API policy (messaging windows, bot disclosure)", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
  ],
  related: ["instagram-chatbot-for-car-dealerships", "instagram-comment-to-dm-automation"],
};
