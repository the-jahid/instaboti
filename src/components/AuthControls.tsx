"use client";

import type { ReactNode } from "react";
import { SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/nextjs";

// The landing page is prerendered once and served from the CDN, so the server
// never reads the session (that would make every visit render on demand).
// Visitors see the signed-out buttons until Clerk loads in the browser and
// says otherwise, which also means search engines read the signed-out page.
function useSignedIn() {
  const { isLoaded, isSignedIn } = useAuth();
  return isLoaded && isSignedIn;
}

export function HeaderAuth() {
  const signedIn = useSignedIn();
  if (signedIn) return <UserButton />;
  return (
    <div className="flex items-center gap-2">
      <SignInButton mode="modal">
        <button
          type="button"
          className="rounded-full px-3 py-2 text-sm font-medium text-foreground/80 hover:text-foreground sm:px-4"
        >
          Log in
        </button>
      </SignInButton>
      <SignUpButton mode="modal">
        <button
          type="button"
          className="brand-gradient rounded-full px-4 py-2 text-sm font-semibold text-white shadow-md shadow-pink-500/20 transition hover:opacity-90"
        >
          Start free
        </button>
      </SignUpButton>
    </div>
  );
}

export function StartButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const signedIn = useSignedIn();
  if (signedIn) {
    return (
      <span className={className} aria-live="polite">
        You’re signed in ✓
      </span>
    );
  }
  return (
    <SignUpButton mode="modal">
      <button type="button" className={className}>
        {children}
      </button>
    </SignUpButton>
  );
}
