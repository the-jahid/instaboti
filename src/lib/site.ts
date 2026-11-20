// One place for the brand, the public URL and every piece of landing-page copy
// that is also published as structured data (JSON-LD), so the visible text and
// what search engines read can never drift apart.

export const site = {
  name: "Instaboti",
  // Set NEXT_PUBLIC_SITE_URL in production; canonical URLs, the sitemap and
  // social previews are all built from it.
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://instaboti.com").replace(/\/$/, ""),
  title: "Instaboti: Instagram AI Chatbot Maker for Business | DM & Comment Auto Reply",
  shortTitle: "Instagram AI Chatbot Maker for Business",
  description:
    "Build an Instagram AI chatbot in minutes, no code. Instaboti answers DMs, auto-replies to comments and story replies, captures leads and books appointments for your business, 24/7.",
  keywords: [
    "instagram ai chatbot",
    "instagram chatbot",
    "instagram chatbot builder",
    "instagram chatbot free",
    "instagram dm automation",
    "instagram auto reply",
    "instagram auto dm",
    "instagram comment auto reply",
    "instagram ai agent",
    "instagram ai assistant",
    "ai dm instagram",
    "instagram lead generation tool",
    "instagram story reply automation",
    "how to automate instagram dms",
    "manychat alternative",
    "instagram bot for business",
  ],
};

export type Feature = {
  icon: string;
  title: string;
  body: string;
};

// Each card targets a phrase people search for (see the hand-over notes):
// comment auto reply, auto DM, story replies, AI agent, lead generation...
export const features: Feature[] = [
  {
    icon: "Bot",
    title: "AI DM agent trained on your business",
    body: "Your Instagram AI chatbot learns your products, prices, policies and tone, then answers every DM like your best team member, not a canned menu.",
  },
  {
    icon: "MessagesSquare",
    title: "Comment-to-DM auto reply",
    body: "Someone comments “PRICE” or “LINK” on a post or Reel? Instaboti replies publicly and sends the details by DM in seconds, turning comments into conversations.",
  },
  {
    icon: "Reply",
    title: "Story reply & mention automation",
    body: "Reply automatically when followers react to your Stories or mention you, so every story reply gets a warm, on-brand answer while the interest is fresh.",
  },
  {
    icon: "Zap",
    title: "Keyword triggers & auto DMs",
    body: "Set keywords, emojis or intents that start a DM flow: send a discount code, a lookbook, a booking link or a lead magnet instantly.",
  },
  {
    icon: "Users",
    title: "Lead capture inside the DM",
    body: "Collect names, emails and phone numbers in a natural chat, qualify buyers with smart questions and send every lead to your CRM or sheet.",
  },
  {
    icon: "BookOpen",
    title: "Knowledge base from your website & files",
    body: "Upload FAQs, menus, PDFs or price lists, or paste your website link. The AI answers only from what you give it, so replies stay accurate.",
  },
  {
    icon: "ShoppingBag",
    title: "Sell products & take orders in DMs",
    body: "Share products, answer sizing and stock questions, and take orders right in Instagram Direct, so shoppers buy without leaving the chat.",
  },
  {
    icon: "CalendarCheck",
    title: "Appointment booking",
    body: "Salons, clinics, coaches and studios let the chatbot offer times, confirm bookings and send reminders, all from an Instagram message.",
  },
  {
    icon: "Inbox",
    title: "Human handover & shared inbox",
    body: "Hand a conversation to a teammate in one click when it needs a human touch. Turn the AI off per contact and pick up where it left off.",
  },
  {
    icon: "Languages",
    title: "Replies in your customer’s language",
    body: "The AI chatbot detects the language of each message and replies in it, so one Instagram account can serve customers worldwide.",
  },
  {
    icon: "ChartColumn",
    title: "DM analytics & conversion tracking",
    body: "See conversations, response times, leads captured and the posts and keywords that bring the most sales.",
  },
  {
    icon: "Webhook",
    title: "Integrations & webhooks",
    body: "Send leads and orders to Google Sheets, your CRM, email tools or any app through webhooks, with no developer needed.",
  },
];

export const steps = [
  {
    title: "Connect your Instagram account",
    body: "Sign in and link your Instagram professional (Business or Creator) account. It takes about a minute.",
  },
  {
    title: "Train your AI chatbot",
    body: "Add your website, FAQs, products and prices, choose a tone of voice, and set comment and keyword triggers.",
  },
  {
    title: "Go live and grow",
    body: "Your Instagram AI chatbot answers DMs, comments and story replies 24/7 while you watch leads and sales come in.",
  },
];

// `href` links a use case to its industry guide; `linkLabel` is the link text.
export const industries: { icon: string; title: string; body: string; href?: string; linkLabel?: string }[] = [
  { icon: "Store", title: "E-commerce & fashion", body: "Answer sizing, stock and shipping questions and send product links from comments.", href: "/blog/instagram-chatbot-for-online-stores", linkLabel: "Instagram chatbot for online stores" },
  { icon: "Scissors", title: "Salons & beauty", body: "Share prices, show available slots and book appointments from a DM.", href: "/blog/instagram-chatbot-for-salons", linkLabel: "Instagram chatbot for salons" },
  { icon: "Utensils", title: "Restaurants & cafés", body: "Send the menu, take reservations and handle delivery questions.", href: "/blog/instagram-chatbot-for-restaurants", linkLabel: "Instagram chatbot for restaurants" },
  { icon: "House", title: "Real estate", body: "Qualify buyers, share listings and book property viewings automatically.", href: "/blog/instagram-chatbot-for-real-estate", linkLabel: "Instagram chatbot for real estate" },
  { icon: "GraduationCap", title: "Coaches & course creators", body: "Deliver lead magnets from comments and sell programs in the DM.", href: "/blog/instagram-dm-automation-for-coaches", linkLabel: "Instagram DM automation for coaches" },
  { icon: "Stethoscope", title: "Clinics & wellness", body: "Answer common questions and book consultations around the clock.", href: "/blog/instagram-chatbot-for-dentists", linkLabel: "Instagram chatbot for dentists" },
  { icon: "Plane", title: "Travel & hotels", body: "Reply to package and room inquiries and capture travel leads." },
  { icon: "Briefcase", title: "Agencies", body: "Build and manage Instagram chatbots for many client accounts." },
];

export const comparison = {
  columns: ["Instaboti AI chatbot", "Instagram’s built-in tools", "Replying by hand"],
  rows: [
    { label: "Understands free-form questions", values: [true, false, true] },
    { label: "Comment-to-DM automation", values: [true, false, false] },
    { label: "Story reply automation", values: [true, false, false] },
    { label: "Answers 24/7 in seconds", values: [true, false, false] },
    { label: "Captures leads into your CRM", values: [true, false, false] },
    { label: "Trained on your own business info", values: [true, false, true] },
    { label: "Scales to thousands of DMs", values: [true, false, false] },
  ],
};

export const faqs = [
  {
    q: "What is an Instagram AI chatbot?",
    a: "An Instagram AI chatbot is software that reads and answers your Instagram Direct messages, comments and story replies automatically. Instaboti uses AI trained on your own business information, so it can answer real customer questions instead of only sending fixed menus.",
  },
  {
    q: "How do I create an Instagram chatbot with Instaboti?",
    a: "Sign up, connect your Instagram professional account, add your business information (website, FAQs, products or price list) and switch the chatbot on. There is no code to write, and most businesses are live in under 10 minutes.",
  },
  {
    q: "Can I try the Instagram chatbot for free?",
    a: "Yes. You can sign up and build your first Instagram AI chatbot for free, with no credit card needed to get started.",
  },
  {
    q: "How do I automate Instagram DMs from comments?",
    a: "Create a comment trigger in Instaboti, choose a post or Reel and a keyword such as “LINK”. When someone comments that keyword, Instaboti replies to the comment and sends them a private DM with your link, offer or answer.",
  },
  {
    q: "Is Instagram DM automation allowed?",
    a: "Yes, when it follows Meta’s rules. Instaboti connects through Instagram’s official messaging API and only replies to people who message you, comment or reply to your Stories, within the messaging windows Instagram allows. It does not send cold, unsolicited mass DMs.",
  },
  {
    q: "Do I need an Instagram Business account?",
    a: "You need an Instagram professional account (Business or Creator). Switching a personal account to a professional one is free and takes a minute in the Instagram app settings.",
  },
  {
    q: "Is Instaboti a ManyChat alternative?",
    a: "Yes. If you are looking for a ManyChat alternative for Instagram, Instaboti covers comment-to-DM, keyword replies and story replies, and puts an AI agent at the center that answers open questions from your own business knowledge.",
  },
  {
    q: "Can the chatbot hand a conversation to a human?",
    a: "Yes. You can take over any conversation from the shared inbox, and turn the AI off for a single contact whenever a customer needs a person.",
  },
  {
    q: "What languages does the Instagram AI chatbot speak?",
    a: "The AI replies in the language your customer writes in, including English, Spanish, Portuguese, Hindi, Arabic, French, German, Italian, Indonesian and many more.",
  },
  {
    q: "Who is Instaboti for?",
    a: "Business owners, social media managers and agencies who get more Instagram messages than they can answer: online stores, salons, restaurants, real estate agents, coaches, clinics, travel agencies and creators.",
  },
];
