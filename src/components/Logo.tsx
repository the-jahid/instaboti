export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="brand-gradient grid size-8 place-items-center rounded-[9px] shadow-[0_2px_6px_-1px_rgb(4_24_85/0.35),inset_0_1px_0_rgb(255_255_255/0.25)]">
        <svg viewBox="0 0 24 24" className="size-5 text-white" fill="none" aria-hidden="true">
          <path
            d="M5 9.5A4.5 4.5 0 0 1 9.5 5h5A4.5 4.5 0 0 1 19 9.5v3a4.5 4.5 0 0 1-4.5 4.5H11l-3.5 2.5V16.7A4.5 4.5 0 0 1 5 12.5v-3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="9.75" cy="11" r="1.15" fill="currentColor" />
          <circle cx="14.25" cy="11" r="1.15" fill="currentColor" />
        </svg>
      </span>
      <span className="text-[19px] font-semibold tracking-tight">Instaboti</span>
    </span>
  );
}
