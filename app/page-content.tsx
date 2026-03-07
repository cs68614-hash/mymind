const highlights = [
  {
    value: "01",
    label: "Hero-first storytelling",
  },
  {
    value: "02",
    label: "Soft glass surfaces",
  },
  {
    value: "03",
    label: "Responsive editorial rhythm",
  },
];

const featureCards = [
  {
    title: "Clear structure",
    body: "Large headlines, restrained copy, and generous spacing keep the message readable before decorative details show up.",
  },
  {
    title: "Material depth",
    body: "Layered gradients, translucent panels, and subtle borders create the polished product-page feel without visual noise.",
  },
  {
    title: "Built to ship",
    body: "The page still lives inside the existing Next.js sandbox with testable content, theme support, and the same workflow scaffolding.",
  },
];

export function PageContent() {
  return (
    <div className="pageStack">
      <section className="heroPanel">
        <div className="heroCopyBlock">
          <p className="eyebrow">Apple-inspired homepage refresh</p>
          <h1 className="heroTitle">Think in calm layers.</h1>
          <p className="heroLede">
            mymind now opens like a product page instead of a utility card: softer surfaces,
            wider spacing, and a more cinematic first impression for the Symphony sandbox.
          </p>
          <div className="actions">
            <a className="button" href="https://github.com/openai/symphony">
              Explore Symphony
            </a>
            <a className="button secondary" href="https://github.com/cs68614-hash/mymind">
              View Repository
            </a>
          </div>
        </div>
        <div className="heroVisual" aria-hidden="true">
          <div className="heroOrb heroOrbLarge" />
          <div className="heroOrb heroOrbSmall" />
          <div className="heroGlass">
            <p>Designed for issue execution, validation, and review handoff.</p>
          </div>
        </div>
      </section>

      <section className="highlightStrip" aria-label="Homepage highlights">
        {highlights.map((item) => (
          <article className="highlightCard" key={item.value}>
            <p className="highlightValue">{item.value}</p>
            <p className="highlightLabel">{item.label}</p>
          </article>
        ))}
      </section>

      <section className="spotlightPanel">
        <div className="spotlightCopy">
          <p className="sectionLabel">A more product-like first screen</p>
          <h2>Closer to Apple&apos;s visual language, but still grounded in this repo.</h2>
          <p>
            The new layout uses centered messaging, elevated content blocks, restrained color,
            and smooth contrast between sections so the homepage feels more intentional and less
            like a default scaffold.
          </p>
        </div>
        <div className="spotlightStage" aria-hidden="true">
          <div className="spotlightScreen">
            <span className="spotlightGlow" />
            <span className="spotlightCaption">mymind product story</span>
          </div>
        </div>
      </section>

      <section className="featureGrid">
        {featureCards.map((card) => (
          <article className="featureCard" key={card.title}>
            <p className="sectionLabel">{card.title}</p>
            <p>{card.body}</p>
          </article>
        ))}
      </section>

      <section className="closingPanel">
        <p className="sectionLabel">Ready for workflow testing</p>
        <h2>Still the same sandbox. Now with a homepage that looks intentionally shipped.</h2>
        <p>
          This keeps the project lightweight while giving the landing experience a more premium
          visual tone across desktop and mobile.
        </p>
      </section>

      <footer className="footer">
        <div>
          <p className="footerLabel">mymind</p>
          <p className="footerCopy">
            A Symphony and harness engineering playground with a calmer, Apple-inspired landing
            page.
          </p>
        </div>
        <div className="footerLinks">
          <a href="https://github.com/cs68614-hash/mymind">GitHub Repository</a>
          <a href="https://github.com/cs68614-hash/mymind/blob/main/WORKFLOW.md">
            Workflow Setup
          </a>
        </div>
      </footer>
    </div>
  );
}
