"use client";
// Asks for the rest of a page that wasn't complete at first.
// Used by the pages of albums, artists and people.
import { usePathname } from "next/navigation";
import { startTransition, useEffect, useState } from "react";
import { again } from "@/app/again";
import TryAgain from "./TryAgain";

export default function Finish() {
  const path = usePathname();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    startTransition(() => again(path).catch(() => setFailed(true)));
  }, [path]);
  return failed && <div className="wrap part"><TryAgain>The rest of this page didn’t load.</TryAgain></div>;
}
