// The made-up artists and albums of the tests.
// Used by the tests and by fake-services.mjs.
import { tmpdir } from "node:os";
import { join } from "node:path";

// The server keeps answers between runs, so every run gets its own IDs and artist. Set in playwright.config.ts.
const RUN = process.env.TEST_RUN ?? "00000000";
/** Requests to services that have no made-up answer. Must stay empty. */
export const UNEXPECTED = join(tmpdir(), `back-cover-${RUN}.log`);
const id = (n) => `${RUN}-0000-4000-8000-${String(n).padStart(12, "0")}`;

export const ARTIST = { id: id(1), name: `The Paper Lanterns ${RUN}` };
export const NEIGHBOUR = { id: id(2), name: "Salt Museum" };
export const WIKIDATA = `Q${parseInt(RUN, 16)}000`;

export const IDA = id(12);
export const PEOPLE = {
  singer: [id(11), "Ada Winter"], bass: [IDA, "Ida Moss"], producer: [id(13), "Tom Reed"],
  designer: [id(14), "Mia Frost"], lawyer: [id(15), "Harbour Records Ltd."],
};

/** Artists with this many records, for the row of stripes. */
export const ROWS = [2, 3, 10, 40].map((count) => ({ count, by: id(200 + count) }));
/** An artist with one cover that takes long. */
export const LATE = id(300);

/** An artist with one cover that only comes when it is asked for again. */
export const FLAKY = id(320);

/** An artist with an album whose cover is blocked. It needs an ID from src/lib/blocked.ts, so it is the same in every run. */
export const HIDDEN = id(310);
export const BLOCKED_COVER = "49688214-8984-3529-9f28-065262d5c845";
/** This one has its own colour there. */
export const BLOCKED_COLOURED = "1b022e01-4da6-387b-8658-8678046e4cef";

const TRACKS = ["Ferry Song", "Lamplight", "Fog", "Last Boat Home"];
/** Oldest first. `plays` runs the other way, so the two orders can't be mixed up. */
export const ALBUMS = [
  { id: id(101), by: ARTIST.id, title: "Night Ferry", date: "1991-03-04", plays: 9000, tracks: TRACKS },
  ...Array.from({ length: 13 }, (_, i) => ({ id: id(102 + i), by: ARTIST.id, title: `Harbour Tapes ${i + 1}`, date: `${1992 + i}-05-01`, plays: 1000 - i * 10, tracks: ["One", "Two", "Three"] })),
  { id: id(120), by: ARTIST.id, title: "Live at the Pier", date: "2006-01-01", plays: 5000, live: true, tracks: ["One"] },
  { id: id(125), by: IDA, title: "Ida Alone", date: "2001-02-03", plays: 300, tracks: ["Attic"] },
  ...ROWS.flatMap(({ by, count }) => Array.from({ length: count }, (_, i) => ({ id: id(count * 1000 + i), by, title: `Row ${count} Record ${i + 1}`, date: `${1950 + i + (i % 3 ? 0 : 1)}-0${1 + (i % 9)}-01`, plays: 10, tracks: ["One"] }))),
  ...Array.from({ length: 4 }, (_, i) => ({ id: id(140 + i), by: LATE, title: `Late ${i + 1}`, date: `${1990 + i}-01-01`, plays: 10, slowCover: i === 1, tracks: ["One"] })),
  ...Array.from({ length: 2 }, (_, i) => ({ id: id(150 + i), by: FLAKY, title: `Flaky ${i + 1}`, date: `${1990 + i}-01-01`, plays: 10, flakyCover: i === 1, tracks: ["One"] })),
  { id: BLOCKED_COVER, by: HIDDEN, title: "Behind the Curtain", date: "1976-01-01", plays: 10, tracks: ["Velvet", "Rope"] },
  { id: BLOCKED_COLOURED, by: HIDDEN, title: "The Quiet Room", date: "1978-01-01", plays: 10, tracks: ["Chair"] },
  { id: id(131), by: LATE, title: "Slow Tide", date: "1998-01-01", plays: 10, slowCredits: true, tracks: ["Ebb", "Flood"] },
  { id: id(130), by: NEIGHBOUR.id, title: "Other Rooms", date: "1999-09-09", plays: 700, noCover: true, tracks: ["Hall", "Stairs"] },
];
export const NIGHT_FERRY = ALBUMS[0].id;
export const NO_COVER = ALBUMS.at(-1).id;
export const SLOW = id(131); // its credits take longer than the first look at a page
export const BUSY = id(999); // for this album, no service answers
export const MISSING = id(404);
