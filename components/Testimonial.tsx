export default function Testimonial({name, location, quote}:{name:string, location?:string, quote:string}){
  return (
    <div className="rounded-2xl border p-6 shadow-sm">
      <blockquote className="text-slate-800 italic">“{quote}”</blockquote>
      <div className="mt-3 text-sm font-semibold text-slate-700">{name}{location ? ` • ${location}` : ""}</div>
    </div>
  )
}
