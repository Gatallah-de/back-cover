// The page of an artist: all records as stripes, most played songs, a short text and similar artists.
// Next.js shows it at /artist/<MusicBrainz ID>.
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Suspense } from "react";
import AlbumGrid from "@/components/AlbumGrid";
import ArtistRecords from "@/components/ArtistRecords";
import Bio from "@/components/Bio";
import Cover from "@/components/Cover";
import FavButton from "@/components/FavButton";
import Finish from "@/components/Finish";
import Fitted from "@/components/Fitted";
import Late from "@/components/Late";
import Loading, { Lines } from "@/components/Loading";
import MusicLink from "@/components/MusicLink";
import { LatePaint } from "@/components/Paint";
import PlayButton, { PlayNote, type Playable } from "@/components/PlayButton";
import TrackRow from "@/components/TrackRow";
import TryAgain from "@/components/TryAgain";
import { cleanText, saysYears } from "@/lib/bio";
import { isMbid, plain } from "@/lib/ids";
import { preview } from "@/lib/preview";
import { inTime } from "@/server/cache";
import { coloursEach, coloursOf, knownColours, tintOf } from "@/server/colours";
import { attempt, isComplete } from "@/server/kept";
import { glimpseOf, knownArtist } from "@/server/known";
import { getPlayable, songList } from "@/server/spotify";
import { getArtist, getBio, getSimilar, getTopTracks, type Artist, type Bio as Text, type Release, type TopTrack } from "@/server/music";

export const maxDuration = 60;
// Made on the first visit, then sent from the cache for up to 30 days. server/kept.ts decides for how long
export const revalidate = 2592000;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isMbid(id)) return { title: "Artist", robots: { index: false } };
  const { until } = await attempt(`/artist/${id}`);
  const artist = await inTime(getArtist(id), until).catch(() => null);
  if (!artist) return { title: knownArtist(id)?.title ?? "Artist" };
  const cover = artist.albums.at(-1)?.id;
  const description = `Albums, most played songs and similar artists for ${artist.name}.`;
  return {
    title: artist.name,
    description,
    alternates: { canonical: `/artist/${artist.id}` },
    openGraph: preview({ title: artist.name, description }, cover),
  };
}

export default async function ArtistPage({ params }: Props) {
  const { id } = await params;
  if (!isMbid(id)) notFound();
  const { first, until } = await attempt(`/artist/${id}`);
  const complete = isComplete("artist", id, until);
  // Known before anything is shown, so the page gets the right status code
  if ((await inTime(getArtist(id), until).catch(() => undefined)) === null) notFound();
  return (
    <>
      <ArtistView id={id} first={first} until={until} />
      {!(await complete) && first && <Finish />}
    </>
  );
}

/** "1998-03" as a fraction of years, to space the stripes. */
const years = (r: Release) => Date.parse(r.date!.length === 4 ? `${r.date}-07-01` : r.date!) / 31_556_952_000;

async function ArtistView({ id, first, until }: { id: string; first: boolean; until: number }) {
  let artist: Artist | null;
  try {
    artist = await inTime(getArtist(id), until);
  } catch {
    if (first) {
      const known = glimpseOf("artist", id);
      return <Loading id={id} page="artist" known={known} colours={knownColours([known?.cover])} later={coloursOf([known?.cover], until)} what="albums and songs" />;
    }
    const known = knownArtist(id);
    return (
      <div className="wrap hero">
        <LatePaint id={known?.cover ?? ""} colours={knownColours([known?.cover])} later={coloursOf([known?.cover], until)} />
        <div className="say">
          <h1 className="name"><Fitted>{known?.title ?? "This artist didn’t load"}</Fitted></h1>
          <TryAgain>{known ? "The rest didn’t load. " : ""}The music database is busy right now.</TryAgain>
        </div>
        {known?.cover && <span className="big"><Cover id={known.cover} title={known.title} sizes="(min-width:820px) 45vw, 90vw" decorative /></span>}
      </div>
    );
  }
  if (!artist) notFound();
  if (artist.id !== id) permanentRedirect(`/artist/${artist.id}`); // merged in MusicBrainz

  const { name, area, begin, end, group, genres } = artist;
  const list = artist.albums.length ? artist.albums : artist.eps;
  const cover = knownArtist(id)?.cover ?? list.at(-1)?.id;
  // The open record first, then its neighbours: on a small screen those are the ones in sight
  const ids = list.map((a) => a.id);
  const open = Math.max(0, ids.indexOf(cover ?? ""));
  const colours = coloursEach([...ids].sort((a, b) => Math.abs(ids.indexOf(a) - open) - Math.abs(ids.indexOf(b) - open)), until);
  // undefined: didn’t load, null: there is no article
  const bio = (artist.wikidata ? inTime(getBio(artist.wikidata), until) : Promise.resolve(null)).then(
    (found) => found && { ...found, text: cleanText(found.text) }, () => undefined);
  // Started here, because the page waits for the text and nothing may start late
  const songs = inTime(getTopTracks(id), until).catch(() => null);
  const spotify = inTime(songs.then((tracks) => getPlayable(name, songList(tracks ?? []))), until).catch(() => []);
  const facts = (years: { begin: boolean; end: boolean }) => {
    const parts = [area, !years.begin && begin && `${group ? "formed" : "born"} ${begin}`, !years.end && end && `${group ? "split up" : "died"} ${end}`];
    const sentence = (s: string) => (s ? `${s.charAt(0).toUpperCase()}${s.slice(1)}. ` : "");
    return sentence(parts.filter(Boolean).join(", ")) + sentence(genres.join(", "));
  };

  const items = list.map((a, i) => {
    const next = list[i + 1];
    return { id: a.id, title: a.title, sub: `${name}, ${a.year}`, wide: next ? Math.max(0.25, Math.round((years(next) - years(a)) * 100) / 100) : 1 };
  });
  // What isn't there yet gets a place of fixed size, or goes to the end: nothing may push the page around
  const [bioNow, similar] = await Promise.all([bio, inTime(getSimilar(id), until).catch(() => undefined)]);
  const late = bioNow === undefined;
  // Our own years, unless the text from Wikipedia gives them: the two often disagree
  const life = facts(saysYears(bioNow?.text ?? "", { group, begin, end }));
  const text = first && late ? <Lines count={5}>Loading the text from Wikipedia</Lines> : <About name={name} bio={bioNow} />;
  const similarPart = similar?.length ? <Similar artists={similar} /> : null;
  const albumOf = (title?: string) => list.find((a) => title && plain(a.title) === plain(title))?.id;
  const span = list.length > 1 ? `${list[0]!.year} to ${list.at(-1)!.year}. The wider the stripe, the longer until the next one.` : "";

  return (
    <>
      <ArtistRecords items={items} first={cover} colours={knownColours(ids)} later={colours} years={span}>
        <h1 className="name"><Fitted>{name}</Fitted></h1>
        <Late late={late} early={<p>{life}</p>} instead={<p className="facts">{life}</p>} />
        <Late late={late} early={text} instead={<div className="about"><Bio>{text}</Bio></div>} />
        <FavButton kind="artist" id={id} title={name} cover={cover} />
      </ArtistRecords>
      <Late late={!similar} early={similarPart} />
      <div className="wrap part split">
        {list.length === 0 ? (
          <section><h2>Albums</h2><p>MusicBrainz lists no albums for {name}.</p></section>
        ) : (
          <AlbumGrid title={artist.albums.length ? "Albums" : "EPs"} albums={list.map((a) => ({ id: a.id, title: a.title, sub: `${name}, ${a.year}`, year: a.year, plays: a.plays, tint: tintOf(a.id) }))} />
        )}
        <Suspense><TopTracks songs={songs} spotify={spotify} first={first} albumOf={albumOf} /></Suspense>
      </div>
      <Late late={!similar} instead={similarPart} />
    </>
  );
}

function About({ name, bio }: { name: string; bio: Text | null | undefined }) {
  if (bio === undefined) return <TryAgain>The text from Wikipedia didn’t load.</TryAgain>;
  if (!bio) return <p>There is no Wikipedia article about {name}.</p>;
  return <p className="bio">{bio.text} <small>From <a href={bio.url}>Wikipedia</a>, <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA</a></small></p>;
}

function Similar({ artists }: { artists: { id: string; name: string }[] }) {
  return (
    <section className="two" aria-labelledby="similar-h">
      <div className="wrap">
        <h2 id="similar-h">Similar artists</h2>
        <ul className="names">{artists.map((a) => <li key={a.id}><MusicLink kind="artist" id={a.id} title={a.name}>{a.name}</MusicLink></li>)}</ul>
      </div>
    </section>
  );
}

async function TopTracks({ songs, spotify, first, albumOf }: { songs: Promise<TopTrack[] | null>; spotify: Playable; first: boolean; albumOf: (title?: string) => string | undefined }) {
  const tracks = await songs;
  const longest = Math.max(1, ...(tracks ?? []).map((t) => t.ms ?? 0));
  return (
    <section aria-labelledby="tracks-h">
      <h2 id="tracks-h">Most played songs</h2>
      {!tracks ? (
        first ? <Lines>Loading the songs</Lines> : <TryAgain>The songs didn’t load.</TryAgain>
      ) : tracks.length === 0 ? (
        <p>No plays on ListenBrainz yet.</p>
      ) : (
        <>
        <PlayNote ids={spotify} />
        <ol className="tracks">
          {tracks.map((t, i) => <TrackRow key={t.id} n={i + 1} title={t.title} sub={t.album} ms={t.ms} longest={longest}><PlayButton ids={spotify} at={i} title={t.title} album={albumOf(t.album)} /></TrackRow>)}
        </ol>
        </>
      )}
    </section>
  );
}
