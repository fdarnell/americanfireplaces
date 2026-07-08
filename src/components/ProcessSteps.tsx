import { Reveal } from "@/components/Reveal";

const steps = [
  {
    title: "Visit & Envision",
    text: "Walk our Sevierville showroom, see live burning displays, and talk through your space with people who've done this for decades.",
  },
  {
    title: "Design & Select",
    text: "We help you choose the right unit, fuel, venting, stone, and mantel — matched to your home's architecture and how you actually live.",
  },
  {
    title: "Expert Installation",
    text: "Our own installers — not subcontractors — handle everything to code, from framing and venting to the final stone joint.",
  },
  {
    title: "Enjoy for Decades",
    text: "Service, parts, and honest advice for the life of your hearth. When you buy from us, you're never on your own.",
  },
];

export function ProcessSteps() {
  return (
    <ol className="mt-14 grid list-none grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <Reveal as="li" key={step.title} delay={(i % 4) as 0 | 1 | 2 | 3}>
          <span aria-hidden="true" className="step-numeral block">
            0{i + 1}
          </span>
          <div className="relative mt-4 border-t border-hairline-strong pt-5 before:absolute before:-top-px before:left-0 before:h-px before:w-10 before:bg-ember before:content-['']">
            <h3 className="mb-2 font-display text-[1.3rem] font-medium">
              {step.title}
            </h3>
            <p className="text-[0.95rem] text-ink2">{step.text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}
