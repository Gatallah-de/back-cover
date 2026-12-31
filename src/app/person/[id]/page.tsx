// The page of someone from the credits: the other albums they are on, and what they did there.
// Next.js shows it at /person/<MusicBrainz ID>. Linked from the credits.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Finish from "@/components/Finish";
import Loading, { Lines } from "@/components/Loading";
import PersonRecords, { FromAlbum } from "@/components/PersonRecords";
import TryAgain from "@/components/TryAgain";
import { isMbid } from "@/lib/ids";
import { didText } from "@/lib/roles";
import { preview } from "@/lib/preview";
import { inTime } from "@/server/cache";
import { coloursOf, knownColours, tintOf } from "@/server/colours";
import { attempt, isComplete } from "@/server/kept";
import { getCreditsOf, getPerson, knownPerson, type Full, type Person } from "@/server/people";

export const maxDuration = 60;
// Made on the first visit, then sent from the cache for up to 30 days. server/kept.ts decides for how long
export const revalidate = 2592000;
export const generateStaticParams = () => [];

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (!isMbid(id)) return { title: "Nothing found" };
  const { until } = await attempt(`/person/${id}`);
  const name = (knownPerson(id) ?? (await inTime(getCreditsOf(id), until).catch(() => null)))?.name;
  if (!name) return { title: "Musician" };
  const description = `Albums with ${name} in the credits, and what they did on each.`;
  return { title: name, description, alternates: { canonical: `/person/${id}` }, openGraph: preview({ title: name, description }, knownPerson(id)?.works[0]?.id) };
}

/** Someone from the credits: the other albums they are on, and what they did there. */
export default async function PersonPage({ params }: Props) {
  const { id } = await params;
  if (!isMbid(id)) notFound();
  const { first, until } = await attempt(`/person/${id}`);
  const complete = isComplete("person", id, until);
  // Known before anything is shown, so the page gets the right status code
  if ((await inTime(getCreditsOf(id), until).catch(() => undefined)) === null) notFound();
  return (
    <>
      <PersonView id={id} first={first} until={until} />
      {!(await complete) && first && <Finish />}
    </>
  );
}

async function PersonView({ id, first, until }: { id: string; first: boolean; until: number }) {
  const known = knownPerson(id);
  const full: Full | null | undefined = await inTime(getPerson(id, until), until).catch(() => undefined);
  const person: Person | undefined = full ?? known;
  const lines = <Lines count={known ? 2 : 4}>{known ? "Loading the other albums" : "Loading albums"}</Lines>;
  if (!person) {
    const instead = first ? lines : <TryAgain>The music database is busy right now.</TryAgain>;
    return <Loading id={id} page="person" known={first ? undefined : { title: "This page didn’t load" }} colours={{}} later={Promise.resolve({})} what="albums" instead={instead} />;
  }

  let note;
  if (!full) note = first ? lines : <TryAgain>These are the best-known albums. The rest didn’t load, because the music database is busy right now.</TryAgain>;
  else if (full.partial) note = first ? lines : <TryAgain>Some albums are still missing, because the music database is busy right now.</TryAgain>;

  // The first one gives the page its cover, or the second one if people came from the first. The index knows them
  // before the rest arrives, so the page doesn’t change colour while people read
  const covers = (known ?? person).works.slice(0, 2).map((w) => w.id);
  const records = {
    id, name: person.name, artist: person.artist, more: full?.more ?? false, covers,
    colours: knownColours(covers), later: coloursOf(covers, until),
    works: person.works.map((w) => {
      const sub = [w.by, w.year].filter(Boolean).join(", ");
      return { id: w.id, title: w.title, by: w.by, sub, line: sub, did: didText(w.roles), tint: tintOf(w.id), year: w.year, plays: w.plays };
    }),
  };
  // The page is the same for everyone. Only the browser knows from which album someone came
  return (
    <Suspense fallback={<PersonRecords {...records}>{note}</PersonRecords>}>
      <FromAlbum {...records}>{note}</FromAlbum>
    </Suspense>
  );
}
