import { LikertGrid } from "../components/LikertGrid";
import { SectionCard } from "../components/SectionCard";

const D_ITEMS = [
  {
    code: "D1",
    statement: "Traditional Indian Sweets — Gulab jamun, jalebi, rasgulla",
  },
  {
    code: "D2",
    statement: "Packaged Namkeen/Snacks — Kurkure, chips, bhujia, mixture",
  },
  {
    code: "D3",
    statement: "Chocolates & Candies — Dairy Milk, KitKat, mints, gummies",
  },
  {
    code: "D4",
    statement: "Bakery Items — Cakes, pastries, cookies, biscuits",
  },
  {
    code: "D5",
    statement: "Ice Cream & Frozen Desserts — All flavors, cones, tubs",
  },
  {
    code: "D6",
    statement: "Health Snacks — Protein bars, granola, roasted snacks",
  },
  {
    code: "D7",
    statement: "Regional/Pune Specialties — Chitale bandhu, misal pav packets",
  },
  {
    code: "D8",
    statement: "International Snacks — Imported candies, instant noodles",
  },
  { code: "D9", statement: "Beverages — Soft drinks, packaged juices" },
  {
    code: "D10",
    statement: "Instant Food — Maggi, instant noodles, cup noodles",
  },
];

const D_LABELS = ["Not likely", "Slightly", "Neutral", "Likely", "Extremely"];

interface SectionDPageProps {
  values: Record<string, number>;
  onChange: (code: string, value: number) => void;
  errors: Record<string, string>;
}

export function SectionDPage({ values, onChange, errors }: SectionDPageProps) {
  return (
    <div className="animate-fade-in">
      <SectionCard
        title="Section D: Product Category Preferences"
        subtitle="Rate your likelihood of impulsively purchasing each category: 1 = Not at all likely → 5 = Extremely likely"
        badge="D"
      >
        <LikertGrid
          items={D_ITEMS}
          values={values}
          onChange={onChange}
          labels={D_LABELS}
          minLabel="Not at all likely"
          maxLabel="Extremely likely"
        />
        {errors.section_d && (
          <p
            className="text-destructive text-xs mt-2"
            data-ocid="sectiond.error_state"
          >
            {errors.section_d}
          </p>
        )}
      </SectionCard>
    </div>
  );
}
