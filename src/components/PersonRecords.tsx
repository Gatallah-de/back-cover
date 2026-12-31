"use client";
// The albums of someone from the credits, without the one people came from.
// Used by the page of a person.
import { useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import type { Palettes } from "@/lib/colours";
import { isMbid } from "@/lib/ids";
import AlbumGrid from "./AlbumGrid";
import Cover from "./Cover";
import Fitted from "./Fitted";
import MusicLink from "./MusicLink";
import { LatePaint } from "./Paint";

type Work = { id: string; title: string; by: string; sub: string; line: string; did: string; tint: string | undefined; year: number | undefined; plays: number | undefined };
type Props = {
  id: string;
  name: string;
  /** Has records of their own */
  artist: boolean;
  works: Work[];
  /** There may be more than we list */
  more: boolean;
  /** Albums whose cover may be the large one, best first */
  covers: string[];
  colours: Palettes;
  later: Promise<Palettes>;
  /** Shown instead of the number of albums */
  children?: ReactNode;
};

/** ?from=…: the album someone came from. */
export function FromAlbum(props: Props) {
  return <PersonRecords {...props} from={useSearchParams().get("from") ?? ""} />;
}

export default function PersonRecords({ id, name, artist, works: all, more, covers, colours, later, from = "", children }: Props & { from?: string }) {
  const came = isMbid(from);
  const works = all.filter((w) => w.id !== from);
  const cover = covers.find((c) => c !== from);
  const top = works.find((w) => w.id === cover);
  const count = `${works.length} ${came ? "other " : ""}${works.length === 1 ? "album" : "albums"}`;
  return (
    <>
      <LatePaint id={cover ?? ""} colours={colours} later={later} />
      <div className="wrap hero small">
        <div className="say">
          <h1 className="name"><Fitted>{name}</Fitted></h1>
          {!children && <p>{works.length ? `In the credits of ${more ? "at least " : ""}${count}.` : `MusicBrainz has no ${came ? "other " : ""}albums with ${name} yet.`}</p>}
          {artist && <p><MusicLink kind="artist" id={id} title={name}>{name}’s own records</MusicLink></p>}
          {children}
        </div>
        {top && (
          <MusicLink kind="album" id={top.id} title={top.title} sub={top.by} cover={top.id} className="big wide-only" label={`Open ${top.title}`}>
            <Cover id={top.id} title={top.title} sizes="(min-width:821px) 360px, 1px" eager decorative />
          </MusicLink>
        )}
      </div>
      {works.length > 0 && (
        <div className="wrap part">
          <AlbumGrid title={came ? "Other albums" : "Albums"} albums={works} sorted />
        </div>
      )}
    </>
  );
}
