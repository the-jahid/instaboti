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
    <div className="relative mx-auto w-full max-w-[22rem]">
      <div
        className="brand-gradient absolute -inset-4 -z-10 rounded-[3rem] opacity-25 blur-2xl"
        aria-hidden="true"
      />
      <figure
        className="overflow-hidden rounded-[2.4rem] border-[6px] border-ink bg-white shadow-2xl shadow-fuchsia-900/20"
        aria-label="Example Instagram DM conversation answered by the Instaboti AI chatbot"
      >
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

        <div className="mx-4 mt-4 rounded-xl border border-line bg-[#faf6f9] p-3 text-[12px] text-muted">
          <span className="font-semibold text-ink">maya.r</span> commented on your Reel:{" "}
          <span className="font-semibold text-brand">“PRICE”</span>
          <span className="mt-1 block text-[11px]">→ Instaboti replied and sent a DM</span>
        </div>

        <ul className="flex flex-col gap-2.5 px-4 pt-4 pb-5">
          {messages.map((m, i) => (
            <li
              key={i}
              className={`bubble max-w-[85%] rounded-3xl px-3.5 py-2 text-[13px] leading-snug ${
                m.from === "user"
                  ? "self-start bg-[#efeff1] text-ink"
                  : "brand-gradient self-end text-white"
              }`}
              style={{ animationDelay: `${m.delay}s` }}
            >
              {m.text}
            </li>
          ))}
        </ul>

        <div className="mx-4 mb-4 flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[12px] text-muted">
          Message…
        </div>
      </figure>
    </div>
  );
}
