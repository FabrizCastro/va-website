"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown, Check, CheckCheck, FileText, Landmark, RotateCcw, ShieldCheck } from "lucide-react";

export default function FinancialControlVisual() {
  const [replay, setReplay] = useState(0);
  const [started, setStarted] = useState(false);
  const flowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    if (flowRef.current) observer.observe(flowRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={flowRef} data-started={started} className="accounting-flow mx-auto max-w-[36rem]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#e6d5b5]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#d9c49a]" />
          Tu contabilidad, paso a paso
        </div>
        <button type="button" onClick={() => setReplay((value) => value + 1)} className="flow-replay inline-flex min-h-11 items-center gap-2 rounded-md px-3 text-xs text-blue-50 transition hover:bg-white/10" aria-label="Repetir animación del flujo contable">
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Repetir
        </button>
      </div>

      <div key={replay} className="flow-sequence relative">
        <ol className="flow-timeline relative space-y-4" aria-label="Ejemplo ilustrativo de nuestro proceso contable">
          <li className="flow-step flow-step-one relative pl-9 sm:pl-12">
            <span className="flow-number">01</span>
            <div className="flow-receipt rounded-xl bg-[#fcfaf5] p-4 text-[#172c4b] shadow-xl sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eee7d8] text-[#806027]"><FileText className="h-5 w-5" aria-hidden="true" /></span>
                  <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[.12em] text-[#6b5a3d]">Comprobante electrónico</p><p className="mt-1 text-sm font-bold">Factura de venta</p></div>
                </div>
                <span className="rounded border border-[#d5cbb6] px-2 py-1 text-[10px] font-semibold tracking-wider">XML</span>
              </div>
              <div className="my-4 border-t border-dashed border-[#d5cbb6]" />
              <dl className="space-y-2 text-xs">
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1"><dt className="text-slate-600">Registro de ventas</dt><dd className="font-semibold text-[#267052]">Verificado</dd></div>
                <div className="flex flex-wrap justify-between gap-x-3 gap-y-1"><dt className="text-slate-600">Sustento tributario</dt><dd className="font-semibold text-[#267052]">Conforme</dd></div>
              </dl>
              <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#267052]"><CheckCheck className="h-4 w-4" aria-hidden="true" /> Compras y ventas registradas</p>
            </div>
          </li>

          <li className="flow-step flow-step-two relative pl-9 sm:pl-12">
            <span className="flow-number">02</span>
            <div className="flow-dark-card flex flex-wrap items-center justify-between gap-3 rounded-xl p-4 sm:p-5">
              <div className="flex items-center gap-3"><span className="flow-icon"><Landmark className="h-5 w-5" aria-hidden="true" /></span><div><p className="text-sm font-bold text-white">Conciliación bancaria</p><p className="mt-1 text-xs text-[#bdc9dc]">Cada movimiento, en su cuenta.</p></div></div>
              <div className="flex flex-wrap gap-1.5 sm:pl-0" aria-label="Bancos: BCP, BBVA e Interbank">
                {['BCP', 'BBVA', 'Interbank'].map((bank) => <span key={bank} className="inline-flex items-center gap-1 rounded border border-white/15 bg-white/[.06] px-2 py-1.5 text-[10px] font-bold text-blue-50"><Landmark className="h-3 w-3 text-[#d9c49a]" aria-hidden="true" />{bank}</span>)}
              </div>
            </div>
          </li>

          <li className="flow-step flow-step-three relative pl-9 sm:pl-12">
            <span className="flow-number">03</span>
            <div className="flow-dark-card flex items-center gap-3 rounded-xl p-4 sm:p-5">
              <div className="flex h-12 w-[88px] shrink-0 items-center justify-center rounded-lg bg-white px-2"><Image src="/assets/institutions/sunat.png" alt="SUNAT" width={200} height={70} className="h-auto w-full" /></div>
              <div className="min-w-0"><p className="text-sm font-bold text-white">Validación tributaria</p><p className="mt-1 text-xs leading-5 text-[#bdc9dc]">SIRE · IGV · Renta mensual</p></div>
              <ShieldCheck className="ml-auto h-5 w-5 shrink-0 text-[#d9c49a]" aria-hidden="true" />
            </div>
          </li>

          <li className="flow-step flow-step-four relative pl-9 sm:pl-12">
            <span className="flow-number flow-number-final"><Check className="h-3.5 w-3.5" aria-hidden="true" /></span>
            <div className="flow-success flex items-center gap-4 rounded-xl border border-[#6cc6a0]/40 bg-[#102e32] p-4 sm:p-5">
              <span className="flow-success-check flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#a6e5c8] text-[#124331]"><CheckCheck className="h-6 w-6" aria-hidden="true" /></span>
              <div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#a6e5c8]">Cierre contable completado</p><p className="mt-1 font-heading text-2xl font-bold text-white">Éxito. Todo en orden.</p><p className="mt-1 text-xs text-[#c1dcd1]">Información clara para decidir y crecer.</p></div>
            </div>
          </li>
        </ol>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pl-9 text-[10px] font-medium text-[#bdc9dc] sm:pl-12">
        <span className="inline-flex items-center gap-1.5"><ArrowDown className="h-3 w-3" aria-hidden="true" /> Del comprobante a la tranquilidad.</span>
        <span>Flujo ilustrativo</span>
      </div>
    </div>
  );
}
