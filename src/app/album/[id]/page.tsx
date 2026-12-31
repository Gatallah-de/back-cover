// The page of an album: cover, tracks to play and everyone in the credits.
// Next.js shows it at /album/<MusicBrainz ID>.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Cover from "@/components/Cover";
import FavButton from "@/components/FavButton";
import Finish from "@/components/Finish";
import Fitted from "@/components/Fitted";
import Loading, { Lines } from "@/components/Loading";
import MusicLink from "@/components/MusicLink";
import PersonLink from "@/components/PersonLink";
import { LatePaint } from "@/components/Paint";
import PlayButton, { PlayNote } from "@/components/PlayButton";
import Record from "@/components/Record";
import TrackRow from "@/components/TrackRow";
import TryAgain from "@/components/TryAgain";
import type { Palettes } from "@/lib/colours";
import { creditLines } from "@/lib/credits";
import { joined } from "@/lib/roles";
import { longDate } from "@/lib/format";
import { isMbid } from "@/lib/ids";
import { preview } from "@/lib/preview";
import { inTime } from "@/server/cache";
import { coloursOf, knownColours } from "@/server/colours";
import { attempt, isComplete } from "@/server/kept";
import { glimpseOf, knownAlbum } from "@/server/known";
import { getPlayable, songList } from "@/server/spotify";
import { linkable, linkableNow } from "@/server/people";
import { byline, getAlbum, getCredits, getMembers, type Album, type Credits } from "@/server/music";

export const maxDuration = 60;
// Made on the first visit, then sent from the cache for up to 30 days. server/kept.ts decides for how long
export const revalidate = 2592000;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isMbid(id)) return { title: "Album", robots: { index: false } };
  const { until } = await attempt(`/album/${id}`);
  const album = await inTime(getAlbum(id), until).catch(() => null);
  if (!album) return { title: knownAlbum(id)?.title ?? "Album" };
  const title = `${album.title} by ${byline(album)}`;
  const description = `Tracks and credits for ${title}: who played, sang and recorded it.`;
  return {
    title,
    description,
    alternates: { canonical: `/album/${id}` },
    openGraph: preview({ title, description }, id),
  };
}

export default async function AlbumPage({ params }: Props) {
  const { id } = await params;
  if (!isMbid(id)) notFound();
  const { first, until } = await attempt(`/album/${id}`);
  const complete = isComplete("album", id, until);
  const later = coloursOf([id], until);
  // Known before anything is shown, so the page gets the right status code
  if ((await inTime(getAlbum(id), until).catch(() => undefined)) === null) notFound();
  return (
    <>
      <AlbumView id={id} first={first} until={until} later={later} />
      {!(await complete) && first && <Finish />}
    </>
  );
}

async function AlbumView({ id, first, until, later }: { id: string; first: boolean; until: number; later: Promise<Palettes> }) {
  let album: Album | null;
  try {
    album = await inTime(getAlbum(id), until);
  } catch {
    if (first) return <Loading id={id} page="album" known={glimpseOf("album", id) ?? { title: "Loading", cover: id }} colours={knownColours([id])} later={later} what="tracks and credits" />;
    const known = knownAlbum(id);
    return (
      <div className="wrap hero">
        <LatePaint id={id} colours={knownColours([id])} later={later} />
        <div className="say">
          <h1 className="name"><Fitted>{known?.title ?? "This album didn’t load"}</Fitted></h1>
          {known && <p>{known.sub}</p>}
          <TryAgain>{known ? "The rest didn’t load. " : ""}The music database is busy right now.</TryAgain>
        </div>
        <span className="big"><Cover id={id} title={known?.title ?? ""} sizes="(min-width:820px) 45vw, 90vw" decorative /></span>
      </div>
    );
  }
  if (!album) notFound();
  // Without an answer there are just no play buttons
  const spotify = inTime(getPlayable(byline(album), songList(album.tracks.map((t) => ({ title: t.title, album: album.title })))), until).catch(() => []);
  const term = encodeURIComponent(`${album.title} ${byline(album)}`);
  const total = album.tracks.reduce((sum, t) => sum + (t.ms ?? 0), 0);
  const longest = Math.max(1, ...album.tracks.map((t) => t.ms ?? 0));
  const facts = [longDate(album.date), `${album.tracks.length} ${album.tracks.length === 1 ? "track" : "tracks"}`, total && `${Math.round(total / 60_000)} minutes`].filter(Boolean).join(", ");

  return (
    <>
      <LatePaint id={id} colours={knownColours([id])} later={later} />
      <div className="wrap hero">
        <div className="say">
          <h1 className="name"><Fitted>{album.title}</Fitted></h1>
          <p className="by">
            {album.artists.map((a) => <span key={a.id}><MusicLink kind="artist" id={a.id} title={a.name}>{a.name}</MusicLink>{a.join}</span>)}
          </p>
          <p>{facts}</p>
          <FavButton kind="album" id={id} title={album.title} cover={id} />
        </div>
        <span className="big"><Record id={id}><Cover id={id} title={album.title} sizes="(min-width:1240px) 560px, (min-width:820px) 45vw, 90vw" eager /></Record></span>
      </div>

      <section className="wrap part" aria-labelledby="tracks-h">
        <div className="head"><h2 id="tracks-h">Tracks</h2><PlayNote ids={spotify} songs={album.tracks.length} /></div>
        <ol className="tracks wide">
          {album.tracks.map((t) => <TrackRow key={t.n} n={t.n} title={t.title} ms={t.ms} longest={longest}><PlayButton ids={spotify} at={t.n - 1} title={t.title} album={id} /></TrackRow>)}
        </ol>
      </section>

      <section className="two" aria-labelledby="credits-h">
        <div className="wrap">
          <h2 id="credits-h">Credits</h2>
          <Suspense>
            <CreditText id={id} first={first} until={until} main={album.artists.map((a) => a.id)} titles={album.tracks.map((t) => t.title)} />
          </Suspense>
        </div>
      </section>

      <p className="wrap part">
        More about this album on <a href={`https://musicbrainz.org/release-group/${id}`}>MusicBrainz</a>, <a href={`https://www.discogs.com/search/?type=release&q=${term}`}>Discogs</a> and <a href={`https://rateyourmusic.com/search?searchtype=l&searchterm=${term}`}>Rate Your Music</a>
      </p>
    </>
  );
}

/** The credits as one running text, like in a booklet. */
async function CreditText({ id, first, until, main, titles }: { id: string; first: boolean; until: number; main: string[]; titles: string[] }) {
  let credits: Credits | null;
  // Without the members, the order is a little less good
  const members = inTime(Promise.all(main.map((a) => getMembers(a).catch(() => []))), until).catch(() => []);
  try {
    credits = await inTime(getCredits(id), until);
  } catch {
    return first ? <Lines>Loading the credits from MusicBrainz, this can take a few seconds</Lines> : <TryAgain>MusicBrainz is busy right now, so the credits didn’t load.</TryAgain>;
  }
  if (!credits?.people.length) {
    return <p>MusicBrainz has no credits for this album yet. <a href={`https://musicbrainz.org/release-group/${id}`}>Anyone can add them.</a></p>;
  }
  const ids = credits.people.map((p) => p.id);
  const links = await inTime(linkable(id, ids), until).catch(() => linkableNow(id, ids));
  const band = await members;
  const lines = creditLines(credits, titles, new Set([...main, ...band.flat()]));
  const numbered = (p: (typeof lines)[number]) => p.tracks.length > 0 && p.tracks.length < Math.min(12, titles.length) && !main.includes(p.id);
  return (
    <>
      <p className="credits">
        {lines.map((p) => {
          // Track numbers only help if someone is on a few tracks
          const numbers = numbered(p) ? ` (${p.tracks.join(", ")})` : "";
          return <span key={p.id}>{links.has(p.id) ? <PersonLink id={p.id} name={p.name} from={id} /> : <b>{p.name}</b>} {joined(p.roles)}{numbers}. </span>;
        })}
      </p>
      <p className="note">{lines.some(numbered) && "Numbers are tracks. "}{credits.label && `Released on ${credits.label}. `}From MusicBrainz.</p>
    </>
  );
}
