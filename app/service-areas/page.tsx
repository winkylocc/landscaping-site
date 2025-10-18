import Section from "@/components/Section";

export default function AreasPage(){
  return (
    <Section title="Service Areas" subtitle="We focus on the Northwest Side and select suburbs.">
      <ul className="grid gap-2 sm:grid-cols-2 md:grid-cols-3 text-slate-700 list-disc pl-6">
        <li>Oriole Park</li>
        <li>Norwood Park</li>
        <li>Edison Park</li>
        <li>Jefferson Park</li>
        <li>Portage Park</li>
        <li>Niles</li>
        <li>Park Ridge</li>
        <li>Harwood Heights</li>
        <li>Gladstone Park</li>
      </ul>
    </Section>
  )
}
