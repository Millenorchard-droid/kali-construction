import Link from "@/components/SiteLink";
import { STEPS } from "@/lib/content";

type Step = { n: string; title: string; body: string; cta?: string; href?: string };

// "How it works" cards, shared by Home and Services: a small number, then heading and copy.
function StepCard({ step }: { step: Step }) {
  return (
    <article className="hiw-card">
      <span className="num-pill">{Number(step.n)}</span>
      <h3 className="hd tight hiw-card-title">{step.title}</h3>
      <p className="hiw-card-body">{step.body}</p>
      {step.cta && step.href && <Link href={step.href} className="btn-ghost hiw-card-link">{step.cta}</Link>}
    </article>
  );
}

export default function StepCards({ steps = STEPS.map(({ n, title, body }) => ({ n, title, body })) }: { steps?: Step[] }) {
  return (
    <div className="grid-3 hiw-cards">
      {steps.map((step) => <StepCard key={step.n} step={step} />)}
    </div>
  );
}
