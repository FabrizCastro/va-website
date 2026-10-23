import Image from "next/image";

export default function AboutSection() {
  return (
    <section id="nosotros" aria-labelledby="about-title" className="scroll-mt-24 bg-white py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16" data-reveal>
        <div>
          <p className="section-kicker">Nuestro estudio</p>
          <h2 id="about-title" className="mt-4 font-heading text-3xl font-bold leading-tight text-brand-primary">Contabilidad con <span className="italic text-[#8a6729]">trato directo.</span></h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">Una persona que conoce tu negocio y te explica tus cuentas con claridad.</p>
        </div>
        <div className="flex items-center gap-5 border-t border-[#ded7c9] pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <Image src="/assets/people/henry.jpeg" alt="Henry Valladares" width={96} height={112} className="h-28 w-24 shrink-0 rounded-sm object-cover object-top" />
          <div><p className="font-heading text-xl font-bold text-brand-primary">Henry Valladares</p><p className="mt-2 text-sm leading-6 text-slate-600">Fundador y contador público</p><p className="mt-3 text-xs font-medium text-[#8a6729]">V&amp;A Profesionales</p></div>
        </div>
      </div>
    </section>
  );
}
