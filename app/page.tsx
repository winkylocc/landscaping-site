import Section from "@/components/Section";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand/5 to-white">
        <div className="container py-20 md:py-28">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Landscaping that looks great in every season.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-700">
            Reliable lawn care and landscaping in Chicago and nearby suburbs.
            Mowing, seasonal cleanups, mulch & bed edging, sod installation, and hardscapes.
          </p>
          <div className="mt-8 flex gap-4">
            <Link href="/contact" className="rounded-2xl bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-dark">Get a Free Quote</Link>
            <Link href="/services" className="rounded-2xl border border-brand px-6 py-3 font-semibold text-brand hover:bg-brand/5">Our Services</Link>
          </div>
        </div>
      </section>

      <Section title="Popular Services" subtitle="Flat, fair pricing and careful work.">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Weekly Mowing</h3>
            <p className="mt-2 text-sm text-slate-600">Keep your lawn crisp, edged, and clean all season.</p>
          </div>
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Spring & Fall Cleanups</h3>
            <p className="mt-2 text-sm text-slate-600">Leaf removal, bed cleanup, shrub trimming, and haul-away.</p>
          </div>
          <div className="rounded-2xl border p-6 shadow-sm">
            <h3 className="text-lg font-semibold">Mulch & Bed Edging</h3>
            <p className="mt-2 text-sm text-slate-600">Fresh mulch and sharp edges that boost curb appeal.</p>
          </div>
        </div>
      </Section>

      <Section title="Service Area" subtitle="Chicago Northwest Side + near suburbs">
        <p className="text-slate-700">
          Oriole Park, Norwood Park, Edison Park, Portage Park, Jefferson Park, Niles, Park Ridge, and nearby.
        </p>
      </Section>
    </>
  );
}
