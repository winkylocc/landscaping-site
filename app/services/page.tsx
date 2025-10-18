import Section from "@/components/Section";
import ServiceCard from "@/components/ServiceCard";

export default function ServicesPage(){
  return (
    <Section title="Services" subtitle="Full-service lawn care and landscaping.">
      <div className="grid gap-6 md:grid-cols-2">
        <ServiceCard title="Weekly Mowing" desc="Mow, trim, edge, and blow off hard surfaces." items={["Weekly/biweekly", "Personalized schedule", "Bagging optional"]} />
        <ServiceCard title="Spring/Fall Cleanups" desc="Leaves, branches, and debris removed; beds refreshed." items={["Leaf removal", "Shrub trimming", "Haul-away"]} />
        <ServiceCard title="Mulch & Bed Edging" desc="Crisp bed edges, weed barrier, premium mulch." items={["Color options", "Per-yard pricing", "Clean finish"]} />
        <ServiceCard title="Sod Installation" desc="Instant-lawn look with proper grading and watering plan." items={["Soil prep", "Quality sod", "Watering schedule"]} />
        <ServiceCard title="Hardscaping" desc="Patios, walkways, and borders built to last." items={["Pavers/natural stone", "Proper base", "Sealing options"]} />
        <ServiceCard title="Snow (Optional)" desc="Seasonal snow clearing for small lots and walks." items={["Per-push/seasonal", "De-icing options"]} />
      </div>
    </Section>
  )
}
