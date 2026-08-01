import type { KnowledgeAtom } from "../simulation/knowledgeAtom";
import type { Showcase } from "./generateShowcase";

export const generateKnowledgeAtoms = (showcase: Showcase): KnowledgeAtom[] => {
  const atoms: KnowledgeAtom[] = showcase.claims.flatMap((claim, index) => [
    {
      id: `atom-announcement-${index + 1}`,
      subject: claim.subject,
      category: "announcement",
      truthStatus: "true_in_generated_world",
      importance: claim.importance,
      secrecy: claim.secrecy,
      tags: [claim.franchiseId],
      detail: `${claim.subject} appears in ${claim.detail}.`,
    },
    {
      id: `atom-release-${index + 1}`,
      subject: claim.subject,
      category: "release_date",
      truthStatus: "uncertain",
      importance: Math.max(20, claim.importance - 20),
      secrecy: claim.secrecy,
      tags: [claim.franchiseId],
      detail: `The stated window is ${claim.releaseWindow}.`,
    },
  ]);

  if (showcase.hardwareClaim) {
    atoms.push({
      id: "atom-hardware",
      subject: "system features",
      category: "hardware",
      truthStatus: "misunderstood",
      importance: 80,
      secrecy: 90,
      tags: ["hardware"],
      detail: showcase.hardwareClaim,
    });
  }
  atoms.push({
    id: "atom-useless-detail",
    subject: "internal detail",
    category: "rumor",
    truthStatus: "true_in_generated_world",
    importance: 25,
    secrecy: 70,
    tags: ["specific-detail"],
    detail: showcase.uselessDetail,
  });
  return atoms;
};
