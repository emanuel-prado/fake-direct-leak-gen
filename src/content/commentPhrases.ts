import type { ThreadAct } from "../simulation/dialogueAct";

export const commentPhrases: Record<Exclude<ThreadAct, "leak_opening" | "claim" | "specific_detail">, string[]> = {
  skeptical_reply: [
    "source: vibes", "This has every item from last month's prediction bingo.",
    "The suspicious part is that the runtime sounds reasonable.", "My uncle works at a spreadsheet and says this is false.",
  ],
  overreaction: [
    "If this is real I will become unbearable for at least a week.",
    "We are so back. I do not know what 'we' refers to yet.", "This would heal the industry and also make discourse much worse.",
  ],
  joke_reply: [
    "The real leak is the friends we confidently misquoted along the way.",
    "Finally, menu chime fans are being acknowledged.", "Thirty seconds of weather confirmed. Cinema is alive.",
  ],
  source_request: ["Source?", "Post the spreadsheet with the cells blurred.", "Which uncle tier are we talking about here?"],
  backpedal: [
    "OP here. I am not confirming that. I am emotionally preparing for it.",
    "To clarify: I said racing game. Everyone else invented the vehicles.",
    "I may have confused a codename with the office Wi-Fi network.",
  ],
  contradiction: [
    "You said 'mostly software' and then described three hardware-adjacent things.",
    "That release window contradicts the investor slide from last week.",
    "The last person with this exact story said the opposite order.",
  ],
  fake_correction: [
    "Small correction: the codename is apparently plural. This changes nothing and everything.",
    "Retail here. That date is a placeholder, but the placeholder is unusually confident.",
    "Localization contractor here: nobody calls it that internally, except one person who absolutely does.",
  ],
  believer_reply: [
    "I know this is fake because it sounds exactly like what I want.",
    "The useless internal detail is what makes me choose belief.", "I have decided this is real until breakfast.",
  ],
  closing_grain_of_salt: [
    "Fake or not, the thread was more entertaining than the last rumor cycle.",
    "Archived for either victory laps or immediate denial.", "See everyone here when a completely different thing gets announced.",
  ],
};
