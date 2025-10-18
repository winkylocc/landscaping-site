"use client";
import { useState } from "react";

export default function QuoteForm(){
  const [status, setStatus] = useState<null | "success" | "error">(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>){
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try{
      const res = await fetch("/api/quote", { method: "POST", headers: {"Content-Type":"application/json"}, body: JSON.stringify(data) });
      if(res.ok){ setStatus("success"); form.reset(); }
      else { setStatus("error"); }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 gap-4">
      <input name="name" placeholder="Your Name" required className="rounded-xl border px-4 py-3"/>
      <input name="phone" placeholder="Phone" required className="rounded-xl border px-4 py-3"/>
      <input name="email" type="email" placeholder="Email" className="rounded-xl border px-4 py-3"/>
      <input name="address" placeholder="Service Address (optional)" className="rounded-xl border px-4 py-3"/>
      <select name="service" className="rounded-xl border px-4 py-3">
        <option value="Mowing">Mowing</option>
        <option value="Cleanups">Spring/Fall Cleanup</option>
        <option value="Mulch">Mulch & Bed Edging</option>
        <option value="Sod">Sod Installation</option>
        <option value="Hardscape">Hardscaping</option>
        <option value="Other">Other</option>
      </select>
      <textarea name="details" placeholder="Tell us about your project…" className="rounded-xl border px-4 py-3" rows={4}></textarea>
      <button disabled={loading} className="rounded-2xl bg-brand px-5 py-3 font-semibold text-white hover:bg-brand-dark">{loading ? "Sending..." : "Get a Free Quote"}</button>
      {status==="success" && <p className="text-green-600">Thanks! We’ll be in touch shortly.</p>}
      {status==="error" && <p className="text-red-600">Something went wrong. Please try again.</p>}
    </form>
  )
}
