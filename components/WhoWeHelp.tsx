"use client";

import { useState } from "react";
import { Check, Plus, X } from "lucide-react";
import Image from "next/image";

const sectors = [
  { title: "Independientes", example: "Profesionales y estudios", image: "profesionales", alt: "Arquitecta independiente trabajando en su estudio", support: ["Recibos por honorarios", "Obligaciones tributarias", "Declaración de renta"] },
  { title: "Microempresas", example: "Tiendas y comercios", image: "comercio", alt: "Emprendedora atendiendo su tienda de abarrotes", support: ["Compras y ventas", "Impuestos mensuales", "Planillas y personal"] },
  { title: "Pequeñas empresas", example: "Servicios y talleres", image: "servicios", alt: "Equipo atendiendo un taller de servicio técnico", support: ["Contabilidad integral", "Conciliación bancaria", "Cierres y reportes"] },
  { title: "Empresas medianas", example: "Producción y operaciones", image: "produccion", alt: "Equipo trabajando en un taller de producción textil", support: ["Control de procesos", "Estados financieros", "Reportes para gerencia"] },
];

export default function WhoWeHelp() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="alcance" aria-labelledby="scope-title" className="relative isolate scroll-mt-24 overflow-hidden bg-[#071a3f] py-14 text-white sm:py-20">
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10 opacity-20" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end" data-reveal>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.22em] text-[#d9c49a]">Nuestro alcance</p>
            <h2 id="scope-title" className="mt-4 text-balance font-heading text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">Tu negocio tiene <span className="italic text-[#d9c49a]">un lugar aquí.</span></h2>
          </div>
          <p className="max-w-[15rem] text-sm leading-6 text-[#bdc9dc]">En cada etapa. A la medida de tu empresa.</p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-4" data-reveal>
          {sectors.map(({ title, example, image, alt, support }) => (
            <article key={title} onPointerEnter={(event) => { if (event.pointerType === "mouse") setActive(image); }} onPointerLeave={(event) => { if (event.pointerType === "mouse") setActive(null); }} className="scope-photo-card relative isolate aspect-[3/4] min-h-60 min-w-0 overflow-hidden rounded-sm border border-white/15 bg-[#142a47] sm:min-h-0">
              <button type="button" aria-label={`Ver acompañamiento para ${title.toLowerCase()}`} aria-expanded={active === image} aria-controls={`scope-${image}`} onClick={() => setActive(active === image ? null : image)} onBlur={() => setActive(null)} onKeyDown={(event) => { if (event.key === "Escape") setActive(null); }} className="absolute inset-0 z-20 cursor-pointer rounded-sm focus-visible:outline-offset-[-4px]" />
              <span className="pointer-events-none absolute right-3 top-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/30 bg-[#071a3f]/60 text-white" aria-hidden="true">{active === image ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}</span>
              <Image src={`/assets/alcance/${image}.webp`} alt={alt} fill sizes="(min-width: 1280px) 300px, (min-width: 1024px) 25vw, 50vw" className="scope-sector-photo -z-20 object-cover" />
              <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#04132d] via-[#04132d]/10 to-transparent" aria-hidden="true" />
              <div className={`pointer-events-none absolute inset-0 flex flex-col justify-end p-3 transition-colors duration-300 motion-reduce:transition-none sm:p-5 ${active === image ? "bg-[#071a3f]/95" : "bg-transparent"}`}>

                <h3 className="font-heading text-[15px] font-bold leading-tight min-[375px]:text-xl sm:text-2xl">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-[#e1e7f0]">{example}</p>
                <ul id={`scope-${image}`} hidden={active !== image} className="mt-4 space-y-2 border-t border-white/20 pt-3">
                  {support.map((item) => <li key={item} className="flex items-start gap-2 text-xs leading-5 text-[#e1e7f0]"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d9c49a]" aria-hidden="true" /><span>{item}</span></li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex flex-col justify-between gap-4 border-t border-white/15 pt-5 sm:mt-8 sm:flex-row sm:items-center" data-reveal>
          <p className="text-xs text-[#bdc9dc]">A tu medida, en cada etapa.</p>
          <p className="text-xs text-[#e6d5b5]">Especialistas en micro y pequeñas empresas.</p>
        </div>
      </div>
    </section>
  );
}
