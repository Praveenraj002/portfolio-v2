import SectionDoodles from "../components/SectionDoodles";
const competencies = [
  ["Agent Construction & Agent SDLC", "Designing, building, testing and shipping agents across their lifecycle."],
  ["Application System Design", "Shaping services, APIs and data flows that stay maintainable as they grow."],
  ["MCP Tooling", "Building MCP servers that give agents safe access to real systems."],
  ["Data Ingestion", "Moving data reliably from source systems into usable stores."],
  ["LLM Fine-tuning", "Adapting models to a domain with curated datasets and evaluation."],
  ["RAG Systems", "Grounding model answers in retrieved, relevant source content."],
  ["Data Modeling", "Structuring data so it is consistent and easy to query."],
  ["Generative AI solutions", "Turning generative models into useful product features."],
  ["Knowledge Engineering", "Organising domain knowledge so agents can find and apply it."],
  ["Data Quality Engineering", "Creating and validating rules that keep data trustworthy."],
  ["Model serving and deployment", "Running models behind dependable endpoints on AWS."],
  ["Backend Engineering", "Writing APIs and services with FastAPI, Python and PostgreSQL."],
];

const Competencies = () => (
  <section className="competencies section" aria-labelledby="competencies-title">
    <div className="section-title">
      <SectionDoodles scene="competencies" />
      <h2 id="competencies-title">Competencies</h2>
    </div>
    <ul className="chip-list">
      {competencies.map(([name, summary]) => <li key={name}><h3>{name}</h3><p>{summary}</p></li>)}
    </ul>
  </section>
);

export default Competencies;
