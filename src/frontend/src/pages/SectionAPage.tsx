import { Input } from "@/components/ui/input";
import { AppUsageGrid } from "../components/AppUsageGrid";
import { QuestionLabel } from "../components/QuestionLabel";
import { RadioGroup } from "../components/RadioGroup";
import { SectionCard } from "../components/SectionCard";

interface SectionAData {
  a1: string;
  a1Other: string;
  a2: string;
  a3: string;
  a4: string;
  a5: string;
  a6: Record<string, string>;
  a7: string;
}

interface SectionAPageProps {
  data: SectionAData;
  onChange: (
    field: keyof SectionAData,
    value: string | Record<string, string>,
  ) => void;
  errors: Record<string, string>;
}

export function SectionAPage({ data, onChange, errors }: SectionAPageProps) {
  return (
    <div className="animate-fade-in">
      <SectionCard
        title="Section A: Screening &amp; Demographic Information"
        badge="A"
      >
        <div className="space-y-7">
          {/* A1 */}
          <div>
            <QuestionLabel code="A1" question="Are you currently?" />
            <RadioGroup
              name="a1"
              value={data.a1}
              onChange={(v) => onChange("a1", v)}
              data-ocid="a1.radio"
              options={[
                {
                  value: "College Student (UG/PG)",
                  label: "College Student (UG/PG)",
                },
                { value: "Young Professional", label: "Young Professional" },
                { value: "Other", label: "Other" },
              ]}
            />
            {data.a1 === "Other" && (
              <Input
                className="mt-2"
                placeholder="Please specify..."
                value={data.a1Other}
                onChange={(e) => onChange("a1Other", e.target.value)}
                data-ocid="a1.input"
              />
            )}
            {errors.a1 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="a1.error_state"
              >
                {errors.a1}
              </p>
            )}
          </div>

          {/* A2 */}
          <div>
            <QuestionLabel code="A2" question="Accommodation status in Pune?" />
            <RadioGroup
              name="a2"
              value={data.a2}
              onChange={(v) => onChange("a2", v)}
              data-ocid="a2.radio"
              options={[
                { value: "Hostel", label: "Hostel" },
                { value: "PG accommodation", label: "PG accommodation" },
                {
                  value: "Rented apt/shared flat",
                  label: "Rented apt/shared flat",
                },
                { value: "With family", label: "With family" },
              ]}
            />
            {errors.a2 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="a2.error_state"
              >
                {errors.a2}
              </p>
            )}
          </div>

          {/* A3 */}
          <div>
            <QuestionLabel code="A3" question="Age group?" />
            <RadioGroup
              name="a3"
              value={data.a3}
              onChange={(v) => onChange("a3", v)}
              data-ocid="a3.radio"
              options={[
                { value: "17-21 yrs", label: "17–21 yrs" },
                { value: "22-25 yrs", label: "22–25 yrs" },
                { value: "26-30 yrs", label: "26–30 yrs" },
                { value: "31-35 yrs", label: "31–35 yrs" },
              ]}
            />
            {errors.a3 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="a3.error_state"
              >
                {errors.a3}
              </p>
            )}
          </div>

          {/* A4 */}
          <div>
            <QuestionLabel code="A4" question="Gender?" />
            <RadioGroup
              name="a4"
              value={data.a4}
              onChange={(v) => onChange("a4", v)}
              data-ocid="a4.radio"
              options={[
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
                { value: "Prefer not to say", label: "Prefer not to say" },
              ]}
            />
            {errors.a4 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="a4.error_state"
              >
                {errors.a4}
              </p>
            )}
          </div>

          {/* A5 */}
          <div>
            <QuestionLabel code="A5" question="Monthly Income?" />
            <RadioGroup
              name="a5"
              value={data.a5}
              onChange={(v) => onChange("a5", v)}
              data-ocid="a5.radio"
              options={[
                { value: "<5K", label: "<5K" },
                { value: "5-10K", label: "5–10K" },
                { value: "10-15K", label: "10–15K" },
                { value: "15-20K", label: "15–20K" },
                { value: ">20K", label: ">20K (Rs.)" },
              ]}
            />
            {errors.a5 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="a5.error_state"
              >
                {errors.a5}
              </p>
            )}
          </div>

          {/* A6 */}
          <div>
            <QuestionLabel code="A6" question="App Usage Frequency" />
            <p className="text-xs text-muted-foreground mb-3">
              Select how frequently you use each app
            </p>
            <div
              className="rounded-md border border-border overflow-hidden"
              data-ocid="a6.table"
            >
              <AppUsageGrid
                values={data.a6}
                onChange={(app, freq) =>
                  onChange("a6", { ...data.a6, [app]: freq })
                }
              />
            </div>
            {errors.a6 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="a6.error_state"
              >
                {errors.a6}
              </p>
            )}
          </div>

          {/* A7 */}
          <div>
            <QuestionLabel
              code="A7"
              question="How frequently do you order snacks/sweets through quick-commerce apps?"
            />
            <RadioGroup
              name="a7"
              value={data.a7}
              onChange={(v) => onChange("a7", v)}
              data-ocid="a7.radio"
              options={[
                { value: "Multiple times/week", label: "Multiple times/week" },
                { value: "Once a week", label: "Once a week" },
                { value: "2-3 times/month", label: "2–3 times/month" },
                { value: "Once a month", label: "Once a month" },
                {
                  value: "Rarely (once in 2-3 months)",
                  label: "Rarely (once in 2–3 months)",
                },
              ]}
            />
            {errors.a7 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="a7.error_state"
              >
                {errors.a7}
              </p>
            )}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
