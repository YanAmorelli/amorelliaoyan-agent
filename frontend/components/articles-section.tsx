import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    title: "Building Production-Ready RAG Systems",
    summary:
      "A deep dive into designing retrieval-augmented generation systems that scale. Covers vector databases, chunking strategies, and evaluation metrics.",
    tags: ["LLM", "RAG", "Vector DB"],
    link: "https://medium.com",
    type: "Medium",
  },
  {
    title: "Real-time Feature Engineering at Scale",
    summary:
      "How we built a feature store handling 10M+ events/second using Apache Kafka and Redis. Lessons learned from production deployment.",
    tags: ["Data Engineering", "Kafka", "Redis"],
    link: "https://medium.com",
    type: "Medium",
  },
  {
    title: "Fine-tuning LLMs for Domain-Specific Tasks",
    summary:
      "A practical guide to fine-tuning large language models with LoRA and QLoRA. Includes benchmarks and cost analysis.",
    tags: ["LLM", "Fine-tuning", "MLOps"],
    link: "#",
    type: "PDF",
  },
  {
    title: "Data Pipeline Observability: Beyond Logging",
    summary:
      "Implementing comprehensive monitoring for data pipelines using OpenTelemetry, custom metrics, and anomaly detection.",
    tags: ["Observability", "Data Quality", "dbt"],
    link: "https://medium.com",
    type: "Medium",
  },
];

export function ArticlesSection() {
  return (
    <section className="py-20" id="articles">
      <div className="mb-12">
        <h2 className="text-sm font-medium uppercase tracking-widest text-muted-foreground mb-2">
          Articles & Research
        </h2>
        <div className="w-12 h-0.5 bg-primary" />
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {articles.map((article, index) => (
          <a
            key={index}
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group block p-6 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {article.title}
              </h3>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              {article.summary}
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2 py-1 rounded bg-secondary text-secondary-foreground"
                >
                  {tag}
                </span>
              ))}
              <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary ml-auto">
                {article.type}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
