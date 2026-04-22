import { Github, Linkedin, Mail } from "lucide-react";

export function HeroSection() {
  return (
    <section className="min-h-[80vh] flex flex-col justify-center">
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-4">
          Yan Liao Amorelli
        </h1>
        <p className="text-xl md:text-2xl text-primary font-medium mb-6">
          AI Engineer & Data Engineer
        </p>
        <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
          I build intelligent data systems and machine learning pipelines that 
          transform raw data into actionable insights. Currently focused on 
          <span className="text-foreground font-medium"> large language models</span>,{" "}
          <span className="text-foreground font-medium">MLOps</span>, and{" "}
          <span className="text-foreground font-medium">scalable data architectures</span>.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-10">
          Previously at Google and Stripe. MS in Computer Science from Stanford.
          Passionate about making AI accessible and production-ready.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/YanAmorelli"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/yan-liao-amorelli"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:career@amorelliaoyan.com"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
