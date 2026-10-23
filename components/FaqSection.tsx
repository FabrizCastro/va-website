import { HelpCircle } from "lucide-react";

export const faqItems = [
  { question: "¿Cómo empezamos?", answer: "Conversamos sobre tu negocio, revisamos lo que necesitas y acordamos el alcance del servicio antes de comenzar." },
  { question: "¿Pueden revisar mis pendientes ante SUNAT?", answer: "Sí. Revisamos declaraciones, libros y comprobantes para identificar pendientes y definir los siguientes pasos." },
  { question: "¿Atienden fuera de Lima?", answer: "Sí. Trabajamos con empresas de todo el Perú mediante documentación digital y reuniones de seguimiento." },
];

export default function FaqSection() {
  return (
    <section className="bg-[#f7f5ef] py-14 sm:py-16" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[.72fr_1.28fr]">
        <div data-reveal><p className="section-kicker">Preguntas frecuentes</p><h2 id="faq-title" className="mt-4 font-heading text-3xl font-bold text-brand-primary sm:text-4xl">Antes de empezar.</h2></div>
        <div className="divide-y divide-slate-200 border-y border-slate-200" data-reveal>
          {faqItems.map(({question,answer}) => <details key={question} className="faq-item group rounded-lg px-2 py-5"><summary className="flex min-h-6 cursor-pointer list-none items-center gap-3 font-bold text-slate-900"><HelpCircle className="h-5 w-5 shrink-0 text-[#8a6729]" aria-hidden="true" /><span>{question}</span><span className="ml-auto text-xl group-open:rotate-45" aria-hidden="true">+</span></summary><p className="mt-3 pl-8 leading-7 text-slate-600">{answer}</p></details>)}
        </div>
      </div>
    </section>
  );
}
