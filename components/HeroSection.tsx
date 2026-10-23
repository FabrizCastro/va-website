import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CheckCheck, Landmark, ShieldCheck } from "lucide-react";
import FinancialControlVisual from "./FinancialControlVisual";

const heroServices = [
  { label: "Cuentas en orden", detail: "Gestión contable", Icon: CheckCheck },
  { label: "Bancos conciliados", detail: "Control financiero", Icon: Landmark },
  { label: "Tributos al día", detail: "Asesoría SUNAT", Icon: ShieldCheck },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[#071a3f] pt-28 text-white sm:pt-32 lg:pt-36">
      <Image
        src="/assets/brand/hero-contabilidad-premium.webp"
        alt="Oficina financiera contemporánea en Lima"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(6,22,49,.94)_0%,rgba(7,26,63,.75)_48%,rgba(7,26,63,.36)_100%)]" />
      <div className="absolute -right-32 top-14 h-[32rem] w-[32rem] rounded-full bg-[#b88a38]/15 blur-[110px]" />
      <div className="hero-grid absolute inset-0 opacity-20" />
      <div className="absolute -left-48 top-16 h-[38rem] w-[38rem] rounded-full border border-white/[0.055]" />
      <div className="absolute -left-24 top-40 h-[28rem] w-[28rem] rounded-full border border-[#d9c49a]/10" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 sm:gap-12 sm:px-6 sm:pb-20 lg:grid-cols-[.92fr_1.08fr] lg:gap-10 lg:pb-24 xl:gap-14">
        <div className="min-w-0 max-w-3xl" data-reveal>
          <h1 className="hero-heading font-heading font-bold">
            Contabilidad clara.
            <span className="mt-2 block italic text-[#d9c49a]">Tranquilidad real.</span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-[#d5deec] sm:text-lg sm:leading-8">
            Nos encargamos de tus cuentas, tus bancos y tus obligaciones ante SUNAT. Tú enfócate en lo que sigue: hacer crecer tu empresa.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#contacto"
              className="ui-button inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#d9c49a] px-6 py-4 text-sm font-extrabold text-[#102342] shadow-xl shadow-slate-950/20 transition hover:bg-[#e6d5b5]"
            >
              Agendar consulta
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/#servicios"
              className="ui-button inline-flex min-h-12 items-center justify-center rounded-md border border-white/35 bg-transparent px-6 py-4 text-sm font-extrabold text-white transition hover:bg-white/10"
            >
              Ver servicios
            </Link>
          </div>

          <Link href="/casos-de-exito" className="mt-4 inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-sm py-2 text-xs text-[#d5deec] transition-colors hover:text-[#e6d5b5]">
            <span>Caso de éxito</span>
            <span aria-hidden="true" className="text-[#d9c49a]">·</span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#e6d5b5]">Margales Company<ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" /></span>
          </Link>

          <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/15 pt-6 sm:gap-5">
            {heroServices.map(({ label, detail, Icon }) => (
              <div key={label} className="min-w-0">
                <Icon className="h-5 w-5 shrink-0 text-[#d9c49a]" aria-hidden="true" />
                <div className="mt-3">
                  <p className="text-xs font-bold leading-5 text-white">{label}</p>
                  <p className="mt-0.5 text-xs leading-5 text-[#bdc9dc]">{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-5 text-[#bdc9dc]">Desde Lima, acompañamos a empresas de todo el Perú.</p>
        </div>

        <div className="relative min-w-0" data-reveal data-reveal-delay="2">
          <FinancialControlVisual />
        </div>
      </div>
    </section>
  );
}
