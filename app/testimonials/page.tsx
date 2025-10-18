import Testimonial from "@/components/Testimonial";

export default function TestimonialsPage(){
  return (
    <section className="py-14 md:py-20">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tight">Testimonials</h2>
        <p className="mt-2 text-slate-600">What neighbors say about our work.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <Testimonial name="Alex J." location="Oriole Park" quote="Prompt, detailed, and friendly. Yard looks great every visit." />
          <Testimonial name="Maya P." location="Park Ridge" quote="Mulch and edging transformed our curb appeal." />
          <Testimonial name="Frank G." location="Jefferson Park" quote="Reliable weekly mowing—no missed weeks." />
          <Testimonial name="Nina S." location="Edison Park" quote="Fair quote, fast scheduling, and tidy cleanup." />
        </div>
      </div>
    </section>
  )
}
