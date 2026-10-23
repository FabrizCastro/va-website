import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section id="testimonios" aria-labelledby="testimonials-title" className="bg-[#f4f0e7] py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-9 px-4 sm:px-6 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
        <div data-reveal><p className="section-kicker">Testimonios de clientes</p><h2 id="testimonials-title" className="mt-4 font-heading text-3xl font-bold leading-tight text-brand-primary sm:text-4xl">La confianza<br /><span className="italic text-[#8a6729]">tiene voz propia.</span></h2><p className="mt-5 text-sm leading-7 text-slate-600">La experiencia de quienes nos confían sus cuentas.</p></div>
        <figure className="relative overflow-hidden rounded-xl border border-[#173766] bg-[#071a3f] p-6 text-white shadow-[0_20px_60px_-40px_#071a3f] sm:p-10" data-reveal>
          <Quote className="h-10 w-10 text-[#d9c49a]" aria-hidden="true" />
          <blockquote className="mt-5 font-heading text-xl leading-8 sm:text-2xl sm:leading-10">“Con V&amp;A logramos ordenar nuestros procesos y tener una lectura mucho más clara de la operación. Hoy tomamos decisiones con información más confiable y oportuna.”</blockquote>
          <figcaption className="mt-7 flex items-center gap-4 border-t border-white/15 pt-6"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#d9c49a]/40 bg-[#d9c49a]/10 font-heading text-xl text-[#d9c49a]" aria-hidden="true">F</span><div><p className="text-sm font-bold">Fabrizzio</p><p className="mt-1 text-xs text-[#bdc9dc]">GSITel Services</p></div></figcaption>
        </figure>
      </div>
    </section>
  );
}
