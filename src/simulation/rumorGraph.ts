export type RumorEdge = {
  fromAtomId: string;
  toAtomId: string;
  relation: "supports" | "contradicts" | "misunderstands";
};

export type RumorGraph = { edges: RumorEdge[] };
