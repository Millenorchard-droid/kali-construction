"use client";

import Link from "@/components/SiteLink";
import { STEPS } from "@/lib/content";
import { ARTS, useInView } from "@/components/StepArt";

type Step = { n: string; title: string; body: string; cta?: string; href?: string };

// Compact "How it works" card, shared by Home and Services:
// small animated icon tile and number pill on top, then heading and copy.
function StepCard({ step, i }: { step: Step; i: number }) {
  const Art = ARTS[i];
  const { ref, seen } = useInView<HTMLDivElement>();
  return (
    <article className="hiw-card">
      <div className="hiw-card-top">
        <div className="hiw-icon" ref={ref}><Art play={seen} /></div>
        <span className="num-pill">{step.n}</span>
      </div>
      <h3 className="hd tight hiw-card-title">{step.title}</h3>
      <p className="hiw-card-body">{step.body}</p>
      {step.cta && step.href && <Link href={step.href} className="btn-ghost hiw-card-link">{step.cta}</Link>}
    </article>
  );
}

export default function StepCards({ steps = STEPS.map(({ n, title, body }) => ({ n, title, body })) }: { steps?: Step[] }) {
  return (
    <div className="grid-3 hiw-cards">
      {steps.map((step, i) => <StepCard key={step.n} step={step} i={i} />)}
    </div>
  );
}
