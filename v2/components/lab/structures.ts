// Crystal structures for the Lab (no three.js import, so the page chunk stays light).
export type StructureId = "sc" | "bcc" | "fcc" | "rocksalt" | "diamond";
type Atom = [number, number, number, number]; // x, y, z (cell units), species

const FCC: Atom[] = [
  [0, 0, 0, 0],
  [0.5, 0.5, 0, 0],
  [0.5, 0, 0.5, 0],
  [0, 0.5, 0.5, 0],
];
const shift = (b: Atom[], d: number[], s: number): Atom[] => b.map(([x, y, z]) => [x + d[0], y + d[1], z + d[2], s]);

// Textbook structures; coordination = nearest neighbours per atom.
export const STRUCTURES: Record<StructureId, { name: string; note: string; coordination: number; basis: Atom[] }> = {
  sc: { name: "Simple cubic", note: "One atom per cell. Polonium is the rare element that packs this way.", coordination: 6, basis: [[0, 0, 0, 0]] },
  bcc: {
    name: "Body-centred cubic",
    note: "An extra atom in the heart of every cube. Iron at room temperature.",
    coordination: 8,
    basis: [[0, 0, 0, 0], [0.5, 0.5, 0.5, 0]],
  },
  fcc: { name: "Face-centred cubic", note: "An atom on every face. Copper, aluminium, gold.", coordination: 12, basis: FCC },
  rocksalt: {
    name: "Rock salt",
    note: "Two face-centred lattices woven together. Table salt, NaCl.",
    coordination: 6,
    basis: [...FCC, ...shift(FCC, [0.5, 0, 0], 1)],
  },
  diamond: {
    name: "Diamond",
    note: "A second face-centred copy, a quarter of the way along the diagonal. Diamond and silicon.",
    coordination: 4,
    basis: [...FCC, ...shift(FCC, [0.25, 0.25, 0.25], 1)],
  },
};
