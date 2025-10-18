import React from "react";

export default function Section({children, id, title, subtitle}:{children: React.ReactNode, id?:string, title?:string, subtitle?:string}){
  return (
    <section id={id} className="py-14 md:py-20">
      <div className="container">
        {title && <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{title}</h2>}
        {subtitle && <p className="mt-2 text-slate-600">{subtitle}</p>}
        <div className="mt-8">
          {children}
        </div>
      </div>
    </section>
  )
}
