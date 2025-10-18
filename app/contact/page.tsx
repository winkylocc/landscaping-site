import QuoteForm from "@/components/QuoteForm";

export default function ContactPage(){
  return (
    <section className="py-14 md:py-20">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tight">Get a Free Quote</h2>
        <p className="mt-2 text-slate-600">Tell us what you need and we’ll get back to you the same day.</p>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <QuoteForm />
          </div>
          <div className="text-sm text-slate-700">
            <p><strong>Hours:</strong> Mon–Sat 8am–6pm</p>
            <p className="mt-2"><strong>Service Area:</strong> Northwest Side of Chicago + nearby suburbs</p>
            <p className="mt-2"><strong>Phone:</strong> (555) 555‑5555</p>
            <p className="mt-2"><strong>Email:</strong> hello@greenleaf.example</p>
          </div>
        </div>
      </div>
    </section>
  )
}
