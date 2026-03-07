const cards = [
  {
    title: "Symphony-ready",
    body: "This repository includes workflow, skills, and review scaffolding so coding agents can operate with repeatable rules.",
  },
  {
    title: "Next.js baseline",
    body: "The app uses the App Router with strict TypeScript, ESLint, Vitest, and a single quality gate command.",
  },
  {
    title: "Harness-friendly",
    body: "Human intent, repo-local instructions, and validation commands live in the repository instead of private chat context.",
  },
];

export default function HomePage() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Harness Engineering Playground</p>
        <h1 className="title">mymind</h1>
        <p className="lede">
          A small Next.js project designed to test the full Symphony workflow: issue pickup,
          isolated execution, validation, PR preparation, and review handoff.
        </p>
        <div className="grid">
          {cards.map((card) => (
            <article className="card" key={card.title}>
              <h2>{card.title}</h2>
              <p>{card.body}</p>
            </article>
          ))}
        </div>
        <div className="actions">
          <a className="button" href="https://github.com/openai/symphony">
            Read Symphony
          </a>
          <a className="button secondary" href="/README.md">
            Repository Docs
          </a>
        </div>
        <footer className="footer">
          <div>
            <p className="footerLabel">mymind</p>
            <p className="footerCopy">
              A Symphony and harness engineering playground for testing autonomous issue delivery.
            </p>
          </div>
          <div className="footerLinks">
            <a href="https://github.com/cs68614-hash/mymind">GitHub Repository</a>
            <a href="https://github.com/cs68614-hash/mymind/blob/main/WORKFLOW.md">
              Workflow Setup
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}
