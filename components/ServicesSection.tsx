"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowRight, BarChart3, Calculator, Check, FileSearch, Scale, Users } from "lucide-react";
import { services } from "@/lib/services";

const icons = [Calculator, Scale, Users, BarChart3, FileSearch];

function scrollToContact(serviceName: string) {
  const url = new URL(window.location.href);
  url.hash = "contacto";
  url.searchParams.set("servicio", serviceName);
  window.history.replaceState({}, "", url.toString());
  window.dispatchEvent(new CustomEvent("va-service-selected", { detail: serviceName }));
  const section = document.getElementById("contacto");
  if (!section) {
    window.location.href = `/?servicio=${encodeURIComponent(serviceName)}#contacto`;
    return;
  }
  window.scrollTo({
    top: Math.max(section.getBoundingClientRect().top + window.scrollY - 80, 0),
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
  section.querySelector<HTMLSelectElement>('select[name="servicio"]')?.focus({ preventScroll: true });
}

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % services.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + services.length) % services.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = services.length - 1;
    else return;
    event.preventDefault();
    setActiveIndex(next);
    tabs.current[next]?.focus({ preventScroll: true });
    tabs.current[next]?.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  }

  return (
    <section id="servicios" aria-labelledby="services-title" className="services-section relative overflow-hidden bg-[#f4f0e7] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end" data-reveal>
          <div><p className="section-kicker">Servicios personalizados</p><h2 id="services-title" className="mt-4 font-heading text-3xl font-bold leading-tight text-brand-primary sm:text-5xl">Una solución para<br /><span className="italic text-[#8a6729]">cada parte de tu negocio.</span></h2></div>
          <p className="max-w-[15rem] text-sm leading-6 text-slate-600">Elige un área. Descubre lo que podemos ordenar contigo.</p>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-xl border border-[#d9c49a]/50 bg-white shadow-[0_24px_70px_-45px_#071a3f] lg:grid-cols-[.7fr_2fr]" data-reveal>
          <div role="tablist" aria-label="Servicios personalizados" className="grid grid-cols-2 gap-px bg-[#d9c49a]/20 p-2 sm:grid-cols-3 lg:flex lg:flex-col lg:gap-2 lg:bg-[#eee8dc] lg:p-4">
            {services.map((service,index) => { const Icon=icons[index]; const selected=index===activeIndex; return <button key={service.id} ref={node=>{tabs.current[index]=node;}} id={`tab-${service.id}`} role="tab" type="button" aria-selected={selected} aria-controls={`panel-${service.id}`} tabIndex={selected?0:-1} onClick={()=>setActiveIndex(index)} onKeyDown={event=>navigateTabs(event,index)} className={`group flex min-h-16 min-w-0 items-center gap-3 rounded-lg px-3 py-4 text-left transition-colors sm:px-4 ${selected?"bg-[#0b2356] text-white shadow-lg":"text-[#44516a] hover:bg-white"}`}><Icon className={`h-5 w-5 shrink-0 ${selected?"text-[#d9c49a]":"text-[#8a6729]"}`} aria-hidden="true" /><span className="min-w-0 text-xs font-bold leading-5 sm:text-sm">{service.label}</span><ArrowRight className={`ml-auto hidden h-4 w-4 shrink-0 lg:block ${selected?"opacity-100":"opacity-20"}`} aria-hidden="true" /></button>;})}
          </div>
          {services.map((service,index)=>{const Icon=icons[index]; return <div key={service.id} role="tabpanel" id={`panel-${service.id}`} aria-labelledby={`tab-${service.id}`} hidden={index!==activeIndex} tabIndex={0} className="service-tabpanel min-w-0 focus-visible:outline-offset-[-4px]">
            <div className="grid h-full md:grid-cols-[.9fr_1.1fr]">
              <div className="service-panel-enter flex flex-col p-6 sm:p-8 lg:px-7 lg:py-10">
                <span className="text-[10px] font-bold uppercase tracking-[.2em] text-[#8a6729]">V&A · Área 0{index+1}</span>
                <h3 className="mt-6 font-heading text-3xl font-bold leading-tight text-brand-primary">{service.title}</h3>
                <p className="mt-5 text-sm leading-7 text-slate-600">{service.outcome}</p>
                <div className="my-6 h-px w-12 bg-[#b88a38]" />
                <p className="mb-7 flex items-center gap-2 text-xs font-semibold text-[#806027]"><Check className="h-4 w-4 shrink-0" aria-hidden="true" />Revisión profesional</p>
                <button type="button" onClick={()=>scrollToContact(service.contactValue)} className="ui-button mt-auto inline-flex min-h-12 items-center justify-between gap-3 rounded-md bg-brand-primary px-4 py-4 text-sm font-bold text-white">Consultar este servicio<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></button>
              </div>
              <div className="service-panel-enter relative isolate flex min-h-[24rem] items-center justify-center overflow-hidden bg-[#071a3f] p-6 sm:p-8">
                <Image src="/assets/brand/hero-contabilidad-premium.webp" alt="" fill sizes="(min-width:1024px) 440px, 100vw" className="-z-20 object-cover opacity-25" />
                <div className="hero-grid absolute inset-0 -z-10 opacity-50" aria-hidden="true" />
                <div className="relative w-full max-w-xs rounded-lg border border-white/20 bg-[#10294a]/95 p-5 shadow-2xl">
                  <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#d9c49a] text-[#071a3f]"><Icon className="h-6 w-6" aria-hidden="true" /></span><span className="font-heading text-5xl text-[#d9c49a]/30" aria-hidden="true">0{index+1}</span></div>
                  <p className="mt-5 text-xs font-bold uppercase tracking-[.14em] text-[#e6d5b5]">{service.label}</p>
                  <ul className="mt-5 space-y-3">{service.features.slice(0,3).map((feature,i)=><li key={feature} className="service-feature flex items-center gap-3 rounded-md border border-white/10 bg-white/[.04] p-3 text-xs font-medium leading-5 text-white" style={{animationDelay:`${i*100}ms`}}><Check className="h-4 w-4 shrink-0 text-[#a6e5c8]" aria-hidden="true" />{feature}</li>)}</ul>
                  <div className="mt-5 flex items-center gap-2 border-t border-white/15 pt-4 text-[10px] text-[#bdc9dc]"><span className="h-1.5 w-1.5 rounded-full bg-[#d9c49a]" />Acompañamiento a tu medida</div>
                </div>
              </div>
            </div>
          </div>;})}
        </div>
      </div>
    </section>
  );
}
