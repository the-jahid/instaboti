import type { Post } from "@/lib/blog";

export const medSpas: Post = {
  slug: "instagram-chatbot-for-med-spas",
  title: "Instagram Chatbot for Med Spas: An AI Receptionist for US Aesthetic Practices",
  metaTitle: "Instagram Chatbot for Med Spas: AI Receptionist for DMs",
  description:
    "How US med spas use an Instagram AI chatbot to answer Botox, filler and laser DMs, book consultations and keep medical details out of Instagram.",
  tag: "Industry",
  published: "2026-11-20",
  updated: "2026-11-20",
  keywords: [
    "instagram chatbot for med spas",
    "ai receptionist for med spas",
    "ai chatbot for med spa",
    "med spa chatbot",
    "med spa instagram",
    "med spa instagram dm",
    "ai receptionist for medical spa",
    "how to get med spa clients on instagram",
    "med spa marketing instagram",
  ],
  answer:
    "For a US med spa, an Instagram chatbot works as an AI receptionist in your DMs. It answers \"how much is Botox?\", \"do you do lip filler?\" and \"do you have a membership?\" within seconds, sends your consultation or booking link, and explains deposits and cancellation rules the same way every time. It should never ask about medical history, medications or pregnancy, or decide who is a good candidate: those belong in your intake form and with your licensed providers. Instagram is not a secure channel for health information, so the bot's job is to answer the general questions and move clients to your booking system quickly. With Instaboti a free first version takes about 2 minutes to set up.",
  takeaways: [
    "The American Med Spa Association counted 10,488 US med spas in 2023, up from 8,899 the year before. Clients compare several of them in their DMs, and the first clear answer usually wins the consultation.",
    "An AI receptionist answers price, treatment and policy questions instantly and sends the booking link. Candidacy, dosing and medical questions go to a licensed provider.",
    "Keep health details out of Instagram. HIPAA compliance guides agree that Meta doesn't sign a business associate agreement for Instagram, and Washington's My Health My Data Act can cover med spas that HIPAA doesn't.",
    "Quote \"from\" prices per unit, syringe or session, and let the bot say that the provider confirms the treatment plan at the consultation.",
    "Meta allows one private reply per comment, within 7 days, so a keyword such as GLOW under a results Reel can send prices and the booking link by DM.",
  ],
  howToName: "How to set up an Instagram chatbot for a med spa",
  sections: [
    {
      id: "why-med-spas-lose-dms",
      heading: "Why do med spas lose bookings in Instagram DMs?",
      blocks: [
        {
          type: "p",
          text: "Because the busiest time for DMs is also the busiest time in the treatment rooms. A results Reel goes out, the comments fill with \"price?\", and the inbox fills with \"how many units would I need?\" while your injectors are with patients and your front desk is checking people in. By the evening, many of those people have booked somewhere that answered first.",
        },
        {
          type: "p",
          text: "The market makes speed matter more every year. The American Med Spa Association's 2024 State of the Industry report counted **10,488 medical spas in the US in 2023**, up from 8,899, with average revenue of about **$1.4 million per location**. In most US cities a client can message five med spas in five minutes.",
        },
        {
          type: "p",
          text: "Instagram is where many of them start. Pew Research Center's 2025 survey found that **50% of US adults use Instagram**, and **80% of adults aged 18 to 29** do. Aesthetic clients follow injectors, save before-and-after posts and ask their questions in the DMs instead of calling.",
        },
        {
          type: "p",
          text: "An AI receptionist on Instagram closes the gap. It connects through Instagram's official messaging API, answers from the treatment menu, prices and policies you give it, and hands the conversation to your team when a question needs a provider.",
        },
      ],
    },
    {
      id: "what-it-handles",
      heading: "What can an AI receptionist answer for a med spa?",
      blocks: [
        {
          type: "table",
          caption: "Med spa DMs an Instagram AI chatbot can handle, and the ones it should pass on",
          head: ["Client asks", "What the chatbot does", "What you give it"],
          rows: [
            ["\"How much is Botox?\"", "Gives your per-unit or per-area price and says the provider confirms the number of units at the visit", "Your pricing and how you quote"],
            ["\"Do you do lip filler / microneedling / laser hair removal?\"", "Says yes or no from your menu, with session length, from-price and the downtime your providers describe", "Full treatment menu"],
            ["\"Can I book a consultation?\"", "Sends the booking link, or collects the treatment, preferred times, name and phone number", "Booking link and consultation rules"],
            ["\"Is there a deposit or cancellation fee?\"", "Explains your deposit, late and no-show rules", "Your policies in plain words"],
            ["\"Do you have memberships or financing?\"", "Explains the plans you offer and sends the details page", "Membership and payment options"],
            ["\"Who does the injections?\"", "Describes your team the way your website does", "Provider bios and credentials"],
            ["\"I'm pregnant / on blood thinners, can I still...?\"", "Doesn't answer. Says a provider will go over it privately and asks the client not to share health details in DMs", "A handover rule for medical questions"],
            ["\"Where are you? Is there parking?\"", "Sends the address, map link, hours and parking notes", "Location details"],
          ],
        },
        {
          type: "p",
          text: "The pattern is simple: anything your front desk would answer from the price list, the bot answers. Anything a nurse injector, physician assistant or physician would answer, the bot passes on.",
        },
      ],
    },
    {
      id: "health-information",
      heading: "How do you keep health information out of Instagram DMs?",
      blocks: [
        {
          type: "p",
          text: "This is the most important part of a med spa setup. Clients volunteer health details all the time: \"I'm breastfeeding, can I get tox?\", \"I had a reaction to filler last year\", \"I take Accutane\". A good chatbot is set up so it never asks for these details and never repeats them back.",
        },
        {
          type: "p",
          text: "**HIPAA.** HIPAA applies to health care providers that send health information electronically for certain transactions, such as insurance claims. If your practice is one of them, Instagram DMs are not the place for protected health information: HIPAA compliance guides agree that Meta does not sign a business associate agreement (BAA) for Instagram. An Instagram chatbot, including Instaboti, does not change that.",
        },
        {
          type: "p",
          text: "**State health privacy laws.** Many med spas are cash-pay and may not be HIPAA covered entities, but state laws can still apply. Washington's **My Health My Data Act** (chapter 19.373 RCW), in force since March 31, 2024 for most businesses and June 30, 2024 for small ones, requires opt-in consent before collecting consumer health data, and law firm summaries list med spas among the businesses it can cover.",
        },
        {
          type: "p",
          text: "Put these rules in your bot's instructions:",
        },
        {
          type: "ul",
          items: [
            "Never ask about medical history, medications, allergies, pregnancy or past reactions.",
            "If a client shares health details, thank them, say a provider will review everything privately, and don't repeat the details back.",
            "Send intake forms only through your booking system or patient portal link, never as questions in the chat.",
            "Never confirm in a public comment reply that someone is a client.",
            "Never say whether someone is a good candidate for a treatment. That is a provider's decision at the consultation.",
          ],
        },
        {
          type: "note",
          title: "This isn't legal advice",
          text: "Which rules apply depends on your state, how your practice is owned and supervised, and how you bill. Ask your compliance advisor or attorney to check your bot's rules before you go live.",
        },
      ],
    },
    {
      id: "by-treatment",
      heading: "How does it work for injectables, lasers, skin and weight-loss programs?",
      blocks: [
        {
          type: "h3",
          text: "Neurotoxins and fillers",
        },
        {
          type: "p",
          text: "Give the bot your per-unit price for neurotoxins, your per-syringe price for fillers, and any first-visit offer. Clients often ask how many units they need; the honest answer is that the provider decides at the visit, and the bot should say exactly that. Add your touch-up policy so the bot can answer \"what if I don't like the result?\" the way you would.",
        },
        {
          type: "h3",
          text: "Laser hair removal and body treatments",
        },
        {
          type: "p",
          text: "These are usually sold as packages, so give the bot your package prices and what's included. Questions that depend on skin type or a medical condition go to a provider, and so do questions about results for a specific person.",
        },
        {
          type: "h3",
          text: "Facials, peels and microneedling",
        },
        {
          type: "p",
          text: "Add the downtime and aftercare notes your providers already hand out. The bot can then answer \"can I wear makeup the next day?\" from your own instructions, and send the aftercare sheet after a booking.",
        },
        {
          type: "h3",
          text: "Medical weight-loss programs",
        },
        {
          type: "p",
          text: "Prescription weight-loss questions are medical questions. Let the bot explain how the program works in general terms, send the program page and book the consultation, but never quote doses, promise results or say who qualifies.",
        },
      ],
    },
    {
      id: "setup",
      heading: "How do you set up a med spa chatbot on Instagram in 2 minutes?",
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
              title: "Connect your med spa's Instagram",
              body: "Log in on Instagram's own screen and approve access to messages and comments. Instaboti never asks for your Instagram password.",
            },
            {
              title: "Add your treatments, prices and policies",
              body: "Paste your website or booking page, or type your treatment menu with from-prices, your booking link, deposit and cancellation rules, memberships, address and hours.",
            },
            {
              title: "Write the health-information rules and handover",
              body: "Tell the bot never to ask for or repeat medical details, to send candidacy and medical questions to a provider, and to hand complaints to a person. Add a **GLOW** comment keyword on your best results Reel and switch on story replies.",
            },
            {
              title: "Test it and go live",
              body: "From a second account, ask for a tox price, a Saturday consultation, the deposit rule, and a question about pregnancy. Check that the last one goes to a person, then switch it on.",
            },
          ],
        },
        {
          type: "cta",
          title: "Give your med spa a receptionist on Instagram",
          text: "Instaboti answers price, treatment and policy DMs and sends your consultation link while your team is with clients. Free to start, about 2 minutes to set up, no credit card.",
        },
      ],
    },
    {
      id: "examples",
      heading: "What should a med spa chatbot say? 6 example messages",
      blocks: [
        {
          type: "examples",
          items: [
            {
              label: "DM after someone comments GLOW",
              text: "Hi! ✨ This is [Spa name]'s automated assistant. Our tox is $[price] per unit, and your provider confirms how many units you need at your visit.\nBook a consultation here: [booking link]\nPlease don't send health details over Instagram. We'll go over everything privately at your appointment.",
            },
            {
              label: "Filler price question",
              text: "Lip filler starts at $[price] per syringe. Most first-time clients book a consultation so the injector can plan the look with you: [booking link]",
            },
            {
              label: "Client shares medical details",
              text: "Thank you for telling us. For your privacy, please don't share health details here. Your provider will review your history with you privately before any treatment. Would you like the consultation link?",
            },
            {
              label: "Membership question",
              text: "Our membership is $[price] a month and includes [benefits]. You can cancel [how to cancel]. All the details are here: [membership link]",
            },
            {
              label: "Deposit and cancellation policy",
              text: "We take a $[amount] deposit to hold your appointment, and it comes off your treatment. You can move or cancel for free up to [hours] hours before. Later cancellations and no-shows keep the deposit.",
            },
            {
              label: "Handover to a provider",
              text: "That's a great question for one of our providers. I've passed it on, and someone from the team will reply here during business hours.",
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
      id: "us-rules",
      heading: "What US rules apply to a med spa chatbot on Instagram?",
      blocks: [
        {
          type: "ul",
          items: [
            "**Meta's messaging rules.** A bot may only reply to people who messaged you, commented or replied to your Story. It can reply for 24 hours after the client's last message, and a person on your team can answer up to 7 days later.",
            "**Say it's automated.** California's BOT Act (Business and Professions Code section 17941) makes it unlawful to use a bot that misleads people in California about being a bot in order to sell goods or services, and a clear disclosure is the safe harbor. One line such as \"This is [Spa name]'s automated assistant\" covers it.",
            "**Health privacy.** HIPAA if your practice is a covered entity, and state laws such as Washington's My Health My Data Act. Keep medical details out of the chat.",
            "**Truthful claims.** The FTC expects health-related claims to be truthful and backed by evidence. Don't let the bot promise results, call a treatment \"painless\" or \"permanent\", or say more than your providers would.",
            "**Texting needs consent.** A phone number shared in a DM is not permission to send marketing texts. Federal and state rules on automated marketing texts require the person's consent, so ask clearly before you add anyone to a text list.",
          ],
        },
        {
          type: "p",
          text: "Meta's full platform rules, with sources, are in [how to make an Instagram chatbot](/blog/how-to-make-instagram-chatbot). Running a salon or lash studio as well? See our [Instagram chatbot for salons](/blog/instagram-chatbot-for-salons) guide.",
        },
      ],
    },
  ],
  faqs: [
    {
      q: "What is an AI receptionist for a med spa?",
      a: "It is an AI chatbot that answers your clients' messages the way a front-desk coordinator would: treatment questions, prices, policies, memberships, location and booking. On Instagram it works inside your DMs, comments and story replies, and passes medical questions to your providers.",
    },
    {
      q: "Is an Instagram chatbot HIPAA compliant?",
      a: "Instagram itself is not a channel for protected health information: HIPAA compliance guides agree Meta does not sign a business associate agreement for Instagram, and a chatbot doesn't change that. Set the bot to answer general questions, never collect health details, and move clients to your booking system or patient portal.",
    },
    {
      q: "Can an Instagram chatbot book med spa consultations?",
      a: "Yes. The usual setup sends your booking link so clients pick a free slot themselves. If you book by hand, the bot collects the treatment, preferred times, name and phone number for your team to confirm.",
    },
    {
      q: "Can the chatbot quote Botox and filler prices?",
      a: "Yes. It quotes your per-unit, per-area or per-syringe prices and explains that the provider confirms the exact plan at the consultation. It should never estimate units or say who is a candidate.",
    },
    {
      q: "Will clients know they're talking to a bot?",
      a: "They should. Meta requires bot disclosure where the law requires it, California's BOT Act requires it when a bot is used to sell, and a short \"automated assistant\" line plus a quick way to reach a person keeps trust high.",
    },
    {
      q: "Is there a free AI receptionist for med spas on Instagram?",
      a: "Instaboti is free to start with no credit card, so you can set up and test your med spa's AI receptionist in about 2 minutes before paying anything.",
    },
  ],
  sources: [
    { label: "American Med Spa Association: 2024 Medical Spa State of the Industry executive report recap", url: "https://www.americanmedspa.org/news/2024-medical-spa-state-of-the-industry-executive-report-recap/" },
    { label: "Pew Research Center: Americans' Social Media Use 2025", url: "https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use-2025/" },
    { label: "HHS: Covered entities and business associates (HIPAA)", url: "https://www.hhs.gov/hipaa/for-professionals/covered-entities/index.html" },
    { label: "Washington State Legislature: Chapter 19.373 RCW, Washington My Health My Data Act", url: "https://app.leg.wa.gov/RCW/default.aspx?cite=19.373" },
    { label: "Ballard Spahr: Will your business be subject to Washington's My Health My Data Act?", url: "https://www.ballardspahr.com/insights/alerts-and-articles/2024/lp/navigating-privacy-compliance-will-your-business-be-subject-to-washingtons-my-health-my-data-act" },
    { label: "California Business and Professions Code section 17941 (BOT Act)", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=BPC&sectionNum=17941" },
    { label: "FTC: Health Products Compliance Guidance", url: "https://www.ftc.gov/business-guidance/resources/health-products-compliance-guidance" },
    { label: "Meta: Messenger Platform and IG Messaging API policy (messaging windows, bot disclosure)", url: "https://developers.facebook.com/documentation/business-messaging/messenger-platform/policy" },
    { label: "Meta: Private replies to comments", url: "https://developers.facebook.com/documentation/business-messaging/instagram-messaging/features/private-replies" },
  ],
  related: ["instagram-chatbot-for-dentists", "instagram-chatbot-for-salons"],
};
