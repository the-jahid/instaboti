// A drawn Instagram-style DM conversation for the hero. Pure markup, no images,
// so it costs nothing for the largest paint and the text stays readable.
const messages: { from: "user" | "bot"; text: string; delay: number }[] = [
  { from: "user", text: "Hi! Is the linen dress still available in M? 😍", delay: 0.1 },
  {
    from: "bot",
    text: "Hi Maya! Yes, the Sand Linen Dress is in stock in M. It’s $59 with free shipping this week. Want the link?",
    delay: 0.5,
  },
  { from: "user", text: "Yes please! Do you ship to Canada?", delay: 0.9 },
  {
    from: "bot",
    text: "We do, 4–6 business days 🇨🇦 Here’s your link, and code INSTA10 takes 10% off at checkout.",
    delay: 1.3,
  },
];

export function PhoneMock() {
  return (
    <figure
      className="mx-auto w-full max-w-[22rem] overflow-hidden rounded-[22px] bg-white shadow-[0_24px_60px_-12px_rgb(3_10_40/0.55)] ring-1 ring-white/40"
      aria-label="Example Instagram DM conversation answered by the Instaboti AI chatbot"
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-[#f7f8fa] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" aria-hidden="true" />
        <span className="size-2.5 rounded-full bg-[#28c840]" aria-hidden="true" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white px-2 py-0.5 text-center text-[10px] text-muted ring-1 ring-line">
          instagram.com/direct
        </span>
      </div>

      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="brand-gradient grid size-9 place-items-center rounded-full p-[2px]">
          <span className="grid size-full place-items-center rounded-full bg-white text-xs font-bold text-ink">
            SL
          </span>
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold text-ink">sandandlinen.store</p>
          <p className="text-[11px] text-emerald-600">AI agent replying · typically in 3s</p>
        </div>
      </div>

      <div className="mx-4 mt-4 rounded-xl border border-line bg-tint p-3 text-[12px] text-muted">
        <span className="font-semibold text-ink">maya.r</span> commented on your Reel:{" "}
        <span className="font-semibold text-brand">“PRICE”</span>
        <span className="mt-1 block text-[11px]">→ Instaboti replied and sent a DM</span>
      </div>

      <ul className="flex flex-col gap-2.5 px-4 pt-4 pb-5">
        {messages.map((m, i) => (
          <li
            key={i}
            className={`bubble max-w-[85%] rounded-[18px] px-3.5 py-2 text-[13px] leading-snug ${
              m.from === "user" ? "self-start bg-[#efeff1] text-ink" : "self-end bg-brand text-white"
            }`}
            style={{ animationDelay: `${m.delay}s` }}
          >
            {m.text}
          </li>
        ))}
      </ul>

      <div className="mx-4 mb-4 flex items-center justify-between gap-2 rounded-full border border-line py-1.5 pr-1.5 pl-4 text-[12px] text-muted">
        Message…
        <span className="grid size-6 place-items-center rounded-full bg-brand text-white" aria-hidden="true">
          <svg viewBox="0 0 16 16" className="size-3" fill="none">
            <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </figure>
  );
}
