// Covers this site never shows. The album, its songs and its page stay, with a text sleeve.
// Used by everything that fetches, sends or shows covers.

/**
 * MusicBrainz release groups. An album can have several, so look for all of them.
 * To block another one: add it here and take its line out of data/colours.json.
 */
export const BLOCKED: ReadonlySet<string> = new Set([
  // Scorpions, Virgin Killer: the album, sets with another album, the single
  "49688214-8984-3529-9f28-065262d5c845",
  "7384e526-a63f-39a3-bf49-108fa7469757",
  "9eda7cb3-e3f0-4c1e-9ba9-d587d29a25a4",
  "35132f88-1e29-4185-8bd7-377fd19a0c95",
  "8a01d23e-fb79-4e24-988c-d9d8ea85e427",
  "afbf4eae-a722-3236-945a-9f5045976107", // Blind Faith, Blind Faith
  "dcdee807-7a10-44c6-8e33-36625d8579ba", // Death Grips, No Love Deep Web
  // Nirvana, Nevermind: the album, other versions, sessions, demos, singles
  "1b022e01-4da6-387b-8658-8678046e4cef",
  "9007f156-33a8-40a1-a29a-4b47d6192005",
  "fbf5ad0f-4da4-3529-8bb4-03a66b01b863",
  "21590daa-5b86-327d-b090-05f2546d2d4a",
  "7278fd8c-6087-4a0b-a914-53d80ef32e33",
  "f12e9382-7d56-4a07-8893-b0a44b288312",
  // Led Zeppelin, Houses of the Holy: the album, the revised versions
  "9b5006e5-b276-3a05-bcdd-8d986842320b",
  "02bbe7ea-8c32-367e-a6c1-718e53389c02",
  "4014a73d-f070-34f8-a54e-cc7e4d33628c", // Bow Wow Wow, See Jungle! See Jungle!
  "138b17a9-9f83-4aa5-9b98-679c633920f3", // Bow Wow Wow, The Last of the Mohicans
  // George Harrison, The Concert for Bangladesh: the album, the single
  "c9b2898a-112c-3600-b085-b470c8b0a9b1",
  "ff2707d7-99f1-458a-9691-7c0055a1e82f",
  "26e5c005-a9f1-364b-a4b5-c80c72f3a3f8", // Caetano Veloso, Jóia
  "3a032793-ecc7-3d8b-9552-d9bb2464e636", // Van Halen, Balance
  "f044212a-c6dd-40a6-8781-31c93069aea0", // Yeah Yeah Yeahs, Mosquito
  // Type O Negative, Slow, Deep and Hard and The Origin of the Feces
  "5d85ecb1-3101-3f65-91e5-1a7f57d77d6f",
  "0a23f68c-d274-3b17-a195-ea552bfe45bb",
  "39ccda0d-f334-3b8d-b1e4-24b50f47c750", // Insane Clown Posse, Tunnel of Love
  // Xiu Xiu, A Promise: the album, the commentary
  "301e16b6-b33e-3a72-8f52-794996e08599",
  "2d07bad7-2547-4e64-9f37-0533b1b09860",
  // Pantera, Far Beyond Driven: the album, a set with another album
  "60b55a8c-fe68-3397-91a3-7444cab57d7b",
  "e85f247e-eaa6-4f47-b602-5aab21b2815c",
  // Flux of Pink Indians, The Fucking Cunts Treat Us Like Pricks: the album, a set with an EP
  "0948a9bc-a9f8-3af6-8b7f-78fa9ae62e3f",
  "e91ae4fd-4f67-3263-89cc-8ee84fca9dc2",
  "731bf22e-bfd3-33d6-867a-c3f811263f09", // Frenzal Rhomb, Dick Sandwich
  "9ed4de73-5d61-3007-afe0-254188dfcbe9", // NOFX, Heavy Petting Zoo
  // Biffy Clyro, The Vertigo of Bliss: the album, the B-sides
  "36d8920f-217c-3222-a34d-a8a8303306e1",
  "1d6fd16c-35e3-4854-bc9f-3b1e2b288bfa",
  "67dd344e-9415-4131-ba70-a5b07a93e77c", // The The, Infected: only the single, not the album
  "ea96edfa-6ef6-30a9-8164-eacdddf28d0a", // Lords of Acid, Voodoo-U
  // Cannibal Corpse, Tomb of the Mutilated: the album, a set with two others
  "c996f842-dd0d-30e8-af7b-53137dac2209",
  "8dd0cf77-32cc-4999-9184-a9811744334a",
]);

/** The archive takes IDs in capitals too. */
export const isBlocked = (id: string) => BLOCKED.has(id.toLowerCase());

/** Colours for the text sleeve and the page of some of them. Chosen by hand, never taken from the cover. */
const COLOURS = new Map([
  ["1b022e01-4da6-387b-8658-8678046e4cef", "#075f8a"], // Nevermind: swimming-pool blue
  ["9b5006e5-b276-3a05-bcdd-8d986842320b", "#f0923a"], // Houses of the Holy: warm orange
]);
export const sleeveColour = (id: string) => COLOURS.get(id.toLowerCase());
