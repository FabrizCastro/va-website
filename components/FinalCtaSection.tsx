"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Mail, MessageCircle, Phone, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/seo";

const serviceOptions = ["Aún no lo tengo claro", "Asesoría contable", "Asesoría tributaria", "Planillas y laboral", "Reportes financieros", "Control interno", "Automatización contable"];
const planOptions = ["Plan Básico", "Plan Intermedio", "Plan Avanzado", "Otros Planes"];

export default function FinalCtaSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(serviceOptions[0]);
  const [plan, setPlan] = useState("");
  const [status, setStatus] = useState("");
  const whatsapp = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const selectedService = params.get("servicio") || "";
    const selectedPlan = params.get("plan") || "";
    if (serviceOptions.includes(selectedService)) setService(selectedService);
    if (planOptions.includes(selectedPlan)) setPlan(selectedPlan);
    const onService = (event: Event) => { const value = (event as CustomEvent<string>).detail; if (serviceOptions.includes(value)) setService(value); };
    const onPlan = (event: Event) => { const value = (event as CustomEvent<string>).detail; if (planOptions.includes(value)) setPlan(value); };
    window.addEventListener("va-service-selected", onService);
    window.addEventListener("va-plan-selected", onPlan);
    return () => { window.removeEventListener("va-service-selected", onService); window.removeEventListener("va-plan-selected", onPlan); };
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = ["Hola, vengo de la web de V&A Profesionales.", `Mi nombre es ${name.trim()}.`, `Teléfono: ${phone.trim()}.`, `Servicio de interés: ${service}.`, plan ? `Plan de interés: ${plan}.` : "", "Quiero coordinar una asesoría."].filter(Boolean).join("\n");
    window.open(`${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setStatus("Tu mensaje está listo en WhatsApp. Revísalo y pulsa enviar.");
  }

  const fieldClass = "min-h-12 w-full border-b border-[#b9b5ac] bg-transparent px-0 py-3 text-base text-[#172c4b] focus-visible:outline-[#8a6729]";
  return (
    <section id="contacto" aria-labelledby="contact-title" className="scroll-mt-24 bg-[#f4f0e7] py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16" data-reveal>
        <div>
          <p className="section-kicker">Contacto</p>
          <h2 id="contact-title" className="mt-4 font-heading text-3xl font-bold leading-tight text-brand-primary">Hablemos de <span className="italic text-[#8a6729]">tu empresa.</span></h2>
          <p className="mt-4 text-sm leading-7 text-slate-600">Cuéntanos qué necesitas. Empezamos por escucharte.</p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-sm font-semibold text-brand-primary">
            <a href={`${whatsapp}?text=${encodeURIComponent("Hola, quiero coordinar una asesoría con V&A Profesionales.")}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2 underline decoration-[#d9c49a] underline-offset-8 hover:text-[#8a6729]"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp</a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="inline-flex min-h-11 items-center gap-2 hover:text-[#8a6729]"><Phone className="h-4 w-4" aria-hidden="true" />Llamar</a>
            <a href={`mailto:${siteConfig.email}`} className="inline-flex min-h-11 items-center gap-2 hover:text-[#8a6729]"><Mail className="h-4 w-4" aria-hidden="true" />Correo</a>
          </div>
        </div>
        <form onSubmit={submit} className="grid min-w-0 gap-5 text-[#172c4b] sm:grid-cols-2">
          <label className="grid gap-1 text-xs font-semibold">Nombre<input name="nombre" autoComplete="name" required maxLength={100} pattern=".*\S.*" value={name} onChange={event => setName(event.target.value)} className={fieldClass} /></label>
          <label className="grid gap-1 text-xs font-semibold">Teléfono<input name="telefono" type="tel" autoComplete="tel" required pattern="[+]?[0-9 ]{7,24}" title="Escribe un teléfono con números y espacios, con prefijo internacional si corresponde." value={phone} onChange={event => setPhone(event.target.value)} className={fieldClass} /></label>
          <label className="grid gap-1 text-xs font-semibold sm:col-span-2">¿Qué necesitas?<select name="servicio" value={service} onChange={event => setService(event.target.value)} className={fieldClass}>{serviceOptions.map(value => <option key={value}>{value}</option>)}</select></label>
          {plan && <p className="text-xs text-[#806027] sm:col-span-2">Consulta sobre: {plan}</p>}
          <div className="sm:col-span-2"><button type="submit" className="ui-button inline-flex min-h-12 items-center justify-center gap-4 rounded-sm bg-[#0b2356] px-5 py-3 text-sm font-bold text-white hover:bg-[#173766]">Preparar consulta<ArrowRight className="h-4 w-4" aria-hidden="true" /></button><p className="mt-3 text-xs leading-5 text-slate-600">Revisa y envía tu mensaje en WhatsApp.</p></div>
          <p role="status" className="text-sm text-[#047857] sm:col-span-2">{status}</p>
        </form>
      </div>
    </section>
  );
}
