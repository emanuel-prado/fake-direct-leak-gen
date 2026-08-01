import type { ParentProps } from "solid-js";

export default function GeneratorShell(props: ParentProps) {
  return (
    <main class="page">
      <section class="shell">
        <header class="shell__header">
          <img class="logo" src={`${import.meta.env.BASE_URL}assets/logo.svg`} alt="Fake Direct Leak Generator" />
          <p class="eyebrow">Anonymous rumor thread simulator</p>
          <p class="subtitle">Pick your favorites, adjust the rumor dial, and generate a completely fake showcase thread.</p>
          <div class="fake-note" aria-label="Parody disclaimer">● Fake / parody — not a real leak</div>
        </header>
        {props.children}
      </section>
      <footer class="credits">
        Yes, the typos are intentional. Created by Emanuel Prado. Not affiliated with or endorsed by Nintendo.
      </footer>
    </main>
  );
}
