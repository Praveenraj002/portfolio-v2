import Reveal from "../components/Reveal";

const stats = [
  ["3+", "years of experience in software engineering"],
  ["80%", "of manual work turned into automated workflows"],
  ["95%", "customer and stakeholder satisfaction on delivered work"],
];

const Stats = () => (
  <section className="section stats" aria-label="Results">
    <Reveal className="section-inner">
      <ul className="stat-grid">
        {stats.map(([value, label]) => <li key={value}><strong>{value}</strong><p>{label}</p></li>)}
      </ul>
    </Reveal>
  </section>
);

export default Stats;
