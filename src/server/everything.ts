// Everything the page of an artist, album or person needs from other services.
// Used by server/kept.ts to know whether a page is complete.
import "server-only";
import { coloursOf } from "./colours";
import { byline, getAlbum, getArtist, getBio, getCredits, getMembers, getSimilar, getTopTracks } from "./music";
import { getPerson, linkable } from "./people";
import { getPlayable, songList } from "./spotify";

/** `coloursOf` never fails, it leaves out what didn't load. Blocked albums and those without a cover are in it, so they aren't missing. */
async function allColours(ids: string[], until: number) {
  const colours = await coloursOf(ids, until);
  if (!ids.every((id) => id in colours)) throw new Error("some colours are missing");
}

export type PageKind = "artist" | "album" | "person";

/** Resolves once all of it is there, or if there is no such page. Rejects if a part is missing. */
export const everything: Record<PageKind, (id: string, until: number) => Promise<unknown>> = {
  async artist(id, until) {
    const artist = await getArtist(id);
    if (!artist) return;
    const songs = getTopTracks(id).then((list) => getPlayable(artist.name, songList(list)));
    const records = artist.albums.length ? artist.albums : artist.eps;
    await Promise.all([songs, getSimilar(id), artist.wikidata && getBio(artist.wikidata), allColours(records.map((a) => a.id), until)]);
  },
  async album(id, until) {
    const [album, credits] = await Promise.all([getAlbum(id), getCredits(id)]);
    if (!album) return;
    await Promise.all([
      ...album.artists.map((a) => getMembers(a.id)), allColours([id], until),
      getPlayable(byline(album), songList(album.tracks.map((t) => ({ title: t.title, album: album.title })))),
      credits?.people.length && linkable(id, credits.people.map((p) => p.id)),
    ]);
  },
  async person(id, until) {
    if ((await getPerson(id, until))?.partial) throw new Error("some albums are missing");
  },
};
