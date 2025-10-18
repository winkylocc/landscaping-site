type Props = {
  title: string;
  desc: string;
  items?: string[];
};

export default function ServiceCard({title, desc, items=[]}:Props){
  return (
    <div className="rounded-2xl border p-6 shadow-sm">
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{desc}</p>
      {items.length > 0 && (
        <ul className="mt-3 list-disc pl-5 text-sm text-slate-700">
          {items.map((it,i)=>(<li key={i}>{it}</li>))}
        </ul>
      )}
    </div>
  )
}
