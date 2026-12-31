"use client";
// A message with a button that loads the page again.
// Used by the pages of albums, artists and people, and by Finish.
import { usePathname } from "next/navigation";
import { useTransition } from "react";
import { again } from "@/app/again";

export default function TryAgain({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [busy, start] = useTransition();
  return (
    <div role="alert" className="again">
      <p>{children}</p>
      <button type="button" className="button" disabled={busy} onClick={() => start(() => again(path).catch(() => undefined))}>{busy ? "Trying again" : "Try again"}</button>
    </div>
  );
}
