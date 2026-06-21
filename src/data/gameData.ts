export interface GameSet {
  index: number;
  label: string;
  puzzleStart: number;
  puzzleCount: number;
  playHref: string;
}

export interface GameLevel {
  id: string;
  title: string;
  gridSize: string;
  difficulty: "Starter" | "Classic" | "Expert";
  image: string;
  thumbnail: string;
  playHref: string;
}

export interface GameCollection {
  id: number;
  slug: string;
  name: string;
  shortName: string;
  badge: string;
  color: string;
  gridLabel: string;
  gridCols: number;
  gridRows: number;
  puzzleCount: number;
  difficulty: "Starter" | "Classic" | "Expert";
  description: string;
  longDescription: string;
  preview: string;
  sets: GameSet[];
  levels: GameLevel[];
}

const fallbackCollectionThumb = "/game-thumbs/jigmerge.svg";
const collectionSetThumbnails: Record<number, string[]> = {
  1: [
    "/levels/level1/13%205x5.png",
    "/levels/level1/23%201.png",
    "/levels/level1/79%20%23566.png",
    "/levels/level1/98%20%23644.png",
    "/levels/level1/ff7b1c47-a699-4d18-a1ff-2d52d14c0fe9.png",
  ],
  2: [
    "/levels/level2/1cd12f02-ac9f-4617-abc1-3355e957ea86.png",
    "/levels/level2/61%20%23623.png",
    "/levels/level2/84.png",
    "/levels/level2/Chicleteira%20Bicicleteira.png",
    "/levels/level2/Kar%20kir%20kur_x-mas.png",
  ],
  3: [
    "/levels/level3/08d5664b-c620-4b94-8fdc-9310b97ab671.png",
    "/levels/level3/27%201.png",
    "/levels/level3/50.png",
    "/levels/level3/9c26a098-de41-465c-8a2f-f4fcc9f65b3a.png",
    "/levels/level3/DINOSAHURUS.png",
  ],
  4: [
    "/levels/level4/28%201.png",
    "/levels/level4/46%20%23506.png",
    "/levels/level4/67466f23-219e-4cff-9531-9934f6b29eef.png",
    "/levels/level4/98.png",
    "/levels/level4/f7282d2f-35a4-497a-aa36-a43f68ff4977.png",
  ],
  5: [
    "/levels/level5/-49.png",
    "/levels/level5/37%20%23553.png",
    "/levels/level5/51.png",
    "/levels/level5/73%20%23523.png",
    "/levels/level5/Cocosini%20mama.png",
  ],
  6: [
    "/levels/level6/100.png",
    "/levels/level6/2%205x5.png",
    "/levels/level6/55.png",
    "/levels/level6/93.png",
    "/levels/level6/Makakini%20Bananini.png",
  ],
  7: [
    "/levels/level7/17%201.png",
    "/levels/level7/41.png",
    "/levels/level7/53.png",
    "/levels/level7/89.png",
    "/levels/level7/Frigo%20Camelo.png",
  ],
  8: [
    "/levels/level8/20251226_0952_K%C3%A8n%20Vui%20Nh%E1%BB%99n_remix_01kdc93wc6eqyafnk3kk38tk9f.png",
    "/levels/level8/38.png",
    "/levels/level8/74.png",
    "/levels/level8/d87a527c-f9aa-4d92-9d12-2b57ba77d7ee.png",
    "/levels/level8/Icha%20Rina%20Maccanova.png",
  ],
  9: [
    "/levels/level9/106.png",
    "/levels/level9/20251226_0938_Chuy%E1%BB%83n%20T%E1%BB%89%20L%E1%BB%87%20D%E1%BB%8Dc_remix_01kdc8b5ptf6eard067r27r4px.png",
    "/levels/level9/67204e7e-1629-4f1b-8c7c-b8ba50ceddb8.png",
    "/levels/level9/d23229e4-0316-422b-b19a-0c0099842fbb.png",
    "/levels/level9/Grana%20funifunichino.png",
  ],
  10: [
    "/levels/level10/29.png",
    "/levels/level10/47%20%23657.png",
    "/levels/level10/7%201.png",
    "/levels/level10/78.png",
    "/levels/level10/demo.png",
  ],
  11: [
    "/levels/level11/20251226_1019_Chuy%E1%BB%83n%20%C4%90%E1%BB%95i%20T%E1%BB%89%20L%E1%BB%87%20D%E1%BB%8Dc_remix_01kdcan157f718bze6jtx11m1b.png",
    "/levels/level11/36.png",
    "/levels/level11/66.png",
    "/levels/level11/99.png",
    "/levels/level11/Nooo%20My%20Hotspot.png",
  ],
  12: [
    "/levels/level12/06c59900-cc6c-455b-b0f2-29f18ebe8fdf.png",
    "/levels/level12/23.png",
    "/levels/level12/59.png",
    "/levels/level12/79.png",
    "/levels/level12/cococino%20rino.png",
  ],
  13: [
    "/levels/level13/38%201.png",
    "/levels/level13/58%20%23597.png",
    "/levels/level13/ananazini.png",
    "/levels/level13/demo%20%23510.png",
    "/levels/level13/Orcalero%20Orcala.png",
  ],
  14: [
    "/levels/level14/10%201.png",
    "/levels/level14/18.png",
    "/levels/level14/6028bede-d751-44fa-a142-dd6960339106.png",
    "/levels/level14/demo%20%23416.png",
    "/levels/level14/Frigco%20Sahuro%20Camelo%20Tung.png",
  ],
  15: [
    "/levels/level15/12%201.png",
    "/levels/level15/33%20%23550.png",
    "/levels/level15/46.png",
    "/levels/level15/demo%20%23589.png",
    "/levels/level15/Mastedonico%20Telepidone%20Planetario.png",
  ],
  16: [
    "/levels/level16/1%20%23305.png",
    "/levels/level16/27.png",
    "/levels/level16/47%201.png",
    "/levels/level16/88.png",
    "/levels/level16/fad97d90-12a1-4800-9d6e-85d48ac77d03.png",
  ],
  17: [
    "/levels/level17/11%204x4.png",
    "/levels/level17/44.png",
    "/levels/level17/49.png",
    "/levels/level17/76%20%23616.png",
    "/levels/level17/BANH%20MI%20RAM%20RAM2.png",
  ],
  18: [
    "/levels/level18/139362bd-03fa-459b-9ae2-fb1a234c9858.png",
    "/levels/level18/56%20%23519.png",
    "/levels/level18/96.png",
    "/levels/level18/Chop%20chop%20chop%20sahur.png",
    "/levels/level18/La%20Vacca%20Saturno%20Saturnita_x-mas.png",
  ],
  19: [
    "/levels/level19/30%201.png",
    "/levels/level19/8%205x5.png",
  ],
};

const getSetThumbnail = (collectionId: number, setIndex: number) =>
  collectionSetThumbnails[collectionId]?.[setIndex] ?? collectionSetThumbnails[collectionId]?.[0] ?? fallbackCollectionThumb;

function createSets(collectionId: number, puzzleCount: number): GameSet[] {
  const setSize = 4;
  const sets: GameSet[] = [];

  for (let puzzleStart = 0; puzzleStart < puzzleCount; puzzleStart += setSize) {
    const index = sets.length + 1;
    const currentSetSize = Math.min(setSize, puzzleCount - puzzleStart);
    sets.push({
      index,
      label: `Set ${index}`,
      puzzleStart,
      puzzleCount: currentSetSize,
      playHref: `/play?collection=${collectionId}&puzzle=${puzzleStart}`,
    });
  }

  return sets;
}

function createLevelCards(collectionId: number, gridLabel: string, difficulty: GameCollection["difficulty"], sets: GameSet[]): GameLevel[] {
  return sets.map((set, setIndex) => {
    const thumbnail = getSetThumbnail(collectionId, setIndex);
    return {
      id: `collection-${String(collectionId).padStart(2, "0")}-set-${set.index}`,
      title: `Collection ${String(collectionId).padStart(2, "0")} ${set.label}`,
      gridSize: gridLabel,
      difficulty,
      image: thumbnail,
      thumbnail,
      playHref: set.playHref,
    };
  });
}

function buildCollection(id: number, gridCols: number, gridRows: number, puzzleCount: number): GameCollection {
  const isStarter = id <= 7;
  const isClassic = id >= 8 && id <= 13;
  const difficulty: GameCollection["difficulty"] = isStarter ? "Starter" : isClassic ? "Classic" : "Expert";
  const badge = `Collection ${String(id).padStart(2, "0")}`;
  const gridLabel = `${gridCols}x${gridRows}`;

  const descriptions = {
    Starter: `A fast ${gridLabel} JigMerge collection for warm-ups, quick sessions, and learning the swap-and-merge rhythm.`,
    Classic: `A fuller ${gridLabel} JigMerge collection with denser boards and longer solve paths for steady puzzle runs.`,
    Expert: `A demanding ${gridLabel} JigMerge collection that stretches memory, planning, and merge control.`,
  } as const;

  const longDescriptions = {
    Starter: `${badge} uses the compact ${gridLabel} board from the live JigMerge game. It is ideal when you want a short browser session, a clean introduction to swapping and merging, or a lower-pressure collection to revisit while chasing cleaner solves.`,
    Classic: `${badge} moves into the live game's larger ${gridLabel} layout. These boards keep the same rules as the smaller collections, but they ask for better pattern memory and more deliberate positioning before groups start to lock together.`,
    Expert: `${badge} matches the large-format ${gridLabel} boards used in the embedded game. These runs are the closest thing JigMerge has to endurance mode: bigger surfaces, slower reveals, and stronger rewards for calm sequencing.`,
  } as const;

  const color = isStarter ? "#ec5b2b" : isClassic ? "#2f6b45" : "#7e9e62";
  const sets = createSets(id, puzzleCount);

  return {
    id,
    slug: `collection-${String(id).padStart(2, "0")}`,
    name: badge,
    shortName: `C${String(id).padStart(2, "0")}`,
    badge,
    color,
    gridLabel,
    gridCols,
    gridRows,
    puzzleCount,
    difficulty,
    description: descriptions[difficulty],
    longDescription: longDescriptions[difficulty],
    preview: getSetThumbnail(id, 0),
    sets,
    levels: createLevelCards(id, gridLabel, difficulty, sets),
  };
}

export const gameCollections: GameCollection[] = [
  ...Array.from({ length: 7 }, (_, index) => buildCollection(index + 1, 3, 3, 20)),
  ...Array.from({ length: 6 }, (_, index) => buildCollection(index + 8, 6, 6, 20)),
  ...Array.from({ length: 5 }, (_, index) => buildCollection(index + 14, 9, 9, 20)),
  buildCollection(19, 9, 9, 7),
];

export const categories = gameCollections;
export const totalPuzzleCount = gameCollections.reduce((sum, collection) => sum + collection.puzzleCount, 0);

export function getCollectionBySlug(slug: string): GameCollection | undefined {
  return gameCollections.find((collection) => collection.slug === slug);
}

export function getCategoryBySlug(slug: string): GameCollection | undefined {
  return getCollectionBySlug(slug);
}

export function getCollectionById(id: number): GameCollection | undefined {
  return gameCollections.find((collection) => collection.id === id);
}

export function getPlayHref(collectionId: number, puzzle = 0): string {
  return `/play?collection=${collectionId}&puzzle=${puzzle}`;
}
