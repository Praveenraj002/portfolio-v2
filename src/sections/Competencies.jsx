const competencies = [
  "Agent Construction",
  "Application System Design",
  "MCP Tooling",
  "Data Ingestion",
  "LLM Fine-tuning",
  "RAG Systems",
  "Data Modeling",
  "Generative AI solutions",
  "Knowledge Engineering",
  "Data Quality Engineering",
  "Model serving and deployment",
  "Backend Engineering",
];

const Competencies = () => (
  <section className="competencies section" aria-labelledby="competencies-title">
    <div className="section-title">
      <h2 id="competencies-title">Competencies</h2>
    </div>
    <ul className="chip-list">
      {competencies.map((competency) => <li key={competency}>{competency}</li>)}
    </ul>
  </section>
);

export default Competencies;
