import { FileStack, ShieldCheck, FileCheck2, ArrowRight, Check } from "lucide-react";

export default function TechnologySection() {
  return (
    <section id="tecnologia" aria-labelledby="technology-title" className="bg-[#071a3f] py-16 text-white sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
        <div data-reveal><p className="section-kicker !text-[#d9c49a]">Tecnología con criterio</p><h2 id="technology-title" className="mt-4 font-heading text-3xl font-bold leading-tight sm:text-4xl">Digital por dentro.<br /><span className="italic text-[#d9c49a]">Humano en lo importante.</span></h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#bdc9dc]">Tus documentos conectados. Cada observación, revisada por un profesional.</p></div>
        <div className="compact-process relative rounded-xl border border-white/15 bg-[#10264a] p-5 sm:p-8" data-reveal>
          <div className="mb-7 flex items-center justify-between gap-3 text-[10px] font-semibold uppercase tracking-wider text-[#d9c49a]"><span>Tu información, conectada</span><span className="flex items-center gap-2 text-[#bdc9dc]"><span className="h-1.5 w-1.5 rounded-full bg-[#a6e5c8]" />Flujo ilustrativo</span></div>
          <div className="grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr]">
            {[{title:"Documentos",Icon:FileStack},{title:"Revisión",Icon:ShieldCheck},{title:"Información lista",Icon:FileCheck2}].map(({title,Icon},i)=><div key={title} className="contents"><div className="flex items-center gap-3 sm:flex-col sm:text-center"><span className={`process-step-icon flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border ${i===1?"border-[#d9c49a] bg-[#d9c49a] text-[#071a3f]":"border-white/15 bg-white/[.04] text-[#e6d5b5]"}`} style={{animationDelay:`${i*450}ms`}}><Icon className="h-7 w-7" aria-hidden="true" /></span><p className="text-xs font-semibold leading-5">{title}</p></div>{i<2&&<ArrowRight className="hidden h-4 w-4 text-[#d9c49a] sm:block" aria-hidden="true" />}</div>)}
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#bdc9dc]">{["Trazabilidad","Validación","Seguimiento"].map(item=><span key={item} className="inline-flex items-center gap-2"><Check className="h-3.5 w-3.5 text-[#a6e5c8]" aria-hidden="true" />{item}</span>)}</div>
        </div>
      </div>
    </section>
  );
}
