import { CalendarCheck, Check, FileCheck2, BarChart3 } from "lucide-react";

const benefits = [
  { title:"Menos pendientes", subtitle:"Vencimientos a la vista.", Icon:CalendarCheck, tags:["Revisar","Programar","Cumplir"] },
  { title:"Más respaldo", subtitle:"Cada documento en su lugar.", Icon:FileCheck2, tags:["Compras","Ventas","Bancos"] },
  { title:"Mejores decisiones", subtitle:"Resultados que puedes entender.", Icon:BarChart3, tags:["Caja","Costos","Resultados"] },
];
export default function BenefitsSection() {
  return (
    <section id="beneficios" aria-labelledby="benefits-title" className="bg-[#f4f0e7] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div data-reveal><p className="section-kicker">Lo que ganas</p><h2 id="benefits-title" className="mt-4 font-heading text-3xl font-bold text-brand-primary sm:text-4xl">Se nota en tus cuentas.<br /><span className="italic text-[#8a6729]">Y en tu tranquilidad.</span></h2></div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {benefits.map(({title,subtitle,Icon,tags},index)=><article key={title} className={`overflow-hidden rounded-xl border p-6 sm:p-7 ${index===1?"border-[#173766] bg-[#0b2356] text-white":"border-[#ded7c9] bg-white text-brand-primary"}`} data-reveal>
            <div className={`relative flex h-40 items-center justify-center rounded-lg border ${index===1?"border-white/10 bg-white/[.04]":"border-[#d9c49a]/30 bg-[#f7f5ef]"}`}>
              {index===0?<div className="grid grid-cols-5 gap-2" aria-hidden="true">{Array.from({length:15},(_,i)=><span key={i} className={`flex h-5 w-5 items-center justify-center rounded ${[3,7,11].includes(i)?"bg-[#0b2356] text-[#d9c49a]":"bg-[#d9c49a]/30"}`}>{[3,7,11].includes(i)&&<Check className="h-3 w-3" />}</span>)}</div>:index===1?<div className="w-40 space-y-2" aria-hidden="true">{tags.map(tag=><div key={tag} className="flex items-center gap-3 rounded border border-white/15 bg-[#173766] p-2.5 text-xs"><FileCheck2 className="h-4 w-4 text-[#d9c49a]" />{tag}<Check className="ml-auto h-3 w-3 text-[#a6e5c8]" /></div>)}</div>:<div className="flex h-24 items-end gap-3 border-b border-[#d9c49a] pb-2" aria-hidden="true">{["h-7","h-11","h-9","h-16","h-20"].map((height,i)=><span key={i} className={`w-5 rounded-t ${height} ${i===4?"bg-[#b88a38]":"bg-[#0b2356]/80"}`} />)}</div>}
            </div>
            <div className="mt-6 flex items-center gap-2 text-[#b88a38]"><Icon className="h-4 w-4" aria-hidden="true" /><span className="text-[10px] font-bold tracking-widest">0{index+1}</span></div>
            <h3 className="mt-3 font-heading text-2xl font-bold">{title}</h3><p className={`mt-2 text-sm leading-6 ${index===1?"text-[#bdc9dc]":"text-slate-600"}`}>{subtitle}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
