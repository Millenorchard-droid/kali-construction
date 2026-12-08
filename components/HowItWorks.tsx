import StepCards from "@/components/StepCards";
import { STEPS } from "@/lib/content";

// Homepage: same cards as Services, with its own calls to action.
const HOME_STEPS = STEPS.map((step, i) => i === 0
  ? { ...step, cta: "See our services →", href: "/services" }
  : i === 2
    ? { ...step, cta: "Get in touch →", href: "/#get-started" }
    : step);

export default function HowItWorks() {
  return <StepCards steps={HOME_STEPS} />;
}
