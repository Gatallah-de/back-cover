"use client";
// Keeps late parts of a page where they don't push the others around.
// Used by the artist page.
import { useState, type ReactNode } from "react";

/** Shows one of the two, and stays with it when the rest of the page arrives. */
export default function Late({ late, early, instead }: { late: boolean; early?: ReactNode; instead?: ReactNode }) {
  const [wasLate] = useState(late);
  return wasLate ? instead : early;
}
