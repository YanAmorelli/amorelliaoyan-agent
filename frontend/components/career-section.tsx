import { ArrowUpRight } from "lucide-react";

// TODO: Fetch this info in a sqlite or nosql db
const experiences = [
  {
    company: "Sys Manager",
    role: "Senior AI Engineer",
    period: "2025 — Present",
    highlights: [
      "Lead development of ML infrastructure serving 100M+ daily predictions",
      "Architected real-time feature store reducing latency by 40%",
      "Built LLM-powered code review system adopted by 500+ engineers",
    ],
    technologies: ["Agents", "MCPs", "Vertex AI", "Python"],
    link: "https://www.sysmanager.com.br/",
  }, 
  {
    company: "3CON",
    role: "Data Engineer",
    period: "2020 — 2025",
    highlights: [
      "Designed fraud detection pipeline processing $1B+ transactions daily",
      "Implemented data quality framework reducing incidents by 60%",
      "Built self-service analytics platform for business teams",
    ],
    technologies: ["Vertex AI", "Airflow/Composer", "Bigquery", "Cloud Run", "Python"],
    link: "https://trescon.com.br/",
  },
];

export function ExperienceSection() {
  return (
    <section className="py-20" id="experience">
      <div className="mb-12">
        <h2 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
          Professional Experience
        </h2>
        <div className="w-12 h-0.5 bg-primary" />
      </div>
      <div className="space-y-8">
        {experiences.map((exp, index) => (
          <div
            key={index}
            className="group grid md:grid-cols-[200px_1fr] gap-4 md:gap-8"
          >
            <div className="text-sm text-muted-foreground font-mono">
              {exp.period}
            </div>
            <div className="pb-8 border-b border-border last:border-0">
              <div className="flex items-start gap-2 mb-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {exp.role}
                  </h3>
                  <a
                    href={exp.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-primary hover:underline"
                  >
                    {exp.company}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
              <ul className="space-y-2 mt-4 mb-4">
                {exp.highlights.map((highlight, i) => (
                  <li
                    key={i}
                    className="text-sm text-muted-foreground leading-relaxed"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
