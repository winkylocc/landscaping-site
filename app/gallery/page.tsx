export default function GalleryPage(){
  return (
    <section className="py-14 md:py-20">
      <div className="container">
        <h2 className="text-3xl font-bold tracking-tight">Gallery</h2>
        <p className="mt-2 text-slate-600">Before/after samples. Replace with your real projects.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {Array.from({length: 9}).map((_,i)=> (
            <div key={i} className="aspect-video rounded-2xl bg-slate-100 border flex items-center justify-center text-slate-500">Image {i+1}</div>
          ))}
        </div>
      </div>
    </section>
  )
}
