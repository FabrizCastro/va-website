import { FileInput, ShieldCheck, MessageSquareText, ArrowRight } from "lucide-react";

const steps = [
  { title: "Nos compartes", caption: "Tus documentos", Icon: FileInput },
  { title: "Revisamos", caption: "Con criterio profesional", Icon: ShieldCheck },
  { title: "Te orientamos", caption: "Con próximos pasos claros", Icon: MessageSquareText },
];

export default function ProcessSection() {
  return (
    <section id="proceso" aria-labelledby="process-title" className="scroll-mt-24 bg-[#071a3f] py-14 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-reveal>
          <p className="section-kicker !text-[#d9c49a]">Cómo trabajamos</p>
          <h2 id="process-title" className="mt-4 font-heading text-3xl font-bold sm:text-4xl">Contigo, <span className="italic text-[#d9c49a]">de principio a fin.</span></h2>
        </div>
        <ol className="compact-process mt-10 grid gap-6 sm:grid-cols-3 sm:gap-8" data-reveal>
          {steps.map(({title, caption, Icon}, index) => (
            <li key={title} className="relative flex items-center gap-4 sm:block">
              <span className="process-step-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-[#d9c49a]/30 bg-[#d9c49a]/10 text-[#d9c49a]" style={{animationDelay: `${index * 650}ms`}}><Icon className="h-6 w-6" aria-hidden="true" /></span>
              {index < 2 && <div className="absolute left-20 right-0 top-7 hidden items-center sm:flex" aria-hidden="true"><span className="process-short-line h-px flex-1 bg-[#d9c49a]/40" style={{animationDelay: `${index * 650 + 350}ms`}} /><ArrowRight className="ml-3 h-4 w-4 text-[#d9c49a]" /></div>}
              <div className="sm:mt-5"><h3 className="font-heading text-xl font-bold">{title}</h3><p className="mt-1 text-sm text-[#bdc9dc]">{caption}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
