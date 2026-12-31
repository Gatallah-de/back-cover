"use server";
// Makes an incomplete page again, this time with more patience.
// Called by Finish and TryAgain. The answer already holds the new page.
import { updateTag } from "next/cache";
import { isMbid } from "@/lib/ids";
import { giveTime } from "@/server/kept";

export async function again(path: string) {
  const [, kind = "", id = ""] = path.split("/");
  if (!["artist", "album", "person"].includes(kind) || !isMbid(id)) return;
  const page = `/${kind}/${id}`;
  await giveTime(page);
  updateTag(page);
}
