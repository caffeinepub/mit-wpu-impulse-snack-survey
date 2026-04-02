import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QuestionLabel } from "../components/QuestionLabel";
import { RadioGroup } from "../components/RadioGroup";
import { SectionCard } from "../components/SectionCard";

interface SectionCData {
  c1: string;
  c2: string;
  c3: string;
  c4: string;
  c4Extra: string;
  c5: string;
  c6: string;
}

interface SectionCPageProps {
  data: SectionCData;
  onChange: (field: keyof SectionCData, value: string) => void;
  errors: Record<string, string>;
}

export function SectionCPage({ data, onChange, errors }: SectionCPageProps) {
  return (
    <div className="animate-fade-in">
      <SectionCard
        title="Section C: Recent Impulse Purchase Experience"
        subtitle="Recall your most recent impulsive snack/sweet purchase on a quick-commerce app."
        badge="C"
      >
        <div className="space-y-7">
          {/* C1 */}
          <div>
            <QuestionLabel code="C1" question="Snack/sweet item purchased:" />
            <Input
              placeholder="e.g. Kurkure, Gulab Jamun, Dairy Milk..."
              value={data.c1}
              onChange={(e) => onChange("c1", e.target.value)}
              className={errors.c1 ? "border-destructive" : ""}
              data-ocid="c1.input"
            />
            {errors.c1 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="c1.error_state"
              >
                {errors.c1}
              </p>
            )}
          </div>

          {/* C2 */}
          <div>
            <QuestionLabel code="C2" question="Approx. price paid (Rs.):" />
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground font-medium">Rs.</span>
              <Input
                type="number"
                placeholder="Amount"
                value={data.c2}
                onChange={(e) => onChange("c2", e.target.value)}
                className={`w-32 ${errors.c2 ? "border-destructive" : ""}`}
                data-ocid="c2.input"
                min="0"
              />
            </div>
            {errors.c2 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="c2.error_state"
              >
                {errors.c2}
              </p>
            )}
          </div>

          {/* C3 */}
          <div>
            <QuestionLabel code="C3" question="Time of order?" />
            <RadioGroup
              name="c3"
              value={data.c3}
              onChange={(v) => onChange("c3", v)}
              data-ocid="c3.radio"
              options={[
                { value: "Morning (6am-12pm)", label: "Morning (6am–12pm)" },
                { value: "Afternoon (12-5pm)", label: "Afternoon (12–5pm)" },
                { value: "Evening (5-9pm)", label: "Evening (5–9pm)" },
                {
                  value: "Late night (9pm-6am)",
                  label: "Late night (9pm–6am)",
                },
              ]}
            />
            {errors.c3 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="c3.error_state"
              >
                {errors.c3}
              </p>
            )}
          </div>

          {/* C4 */}
          <div>
            <QuestionLabel
              code="C4"
              question="Did you add items beyond your initial intention?"
            />
            <RadioGroup
              name="c4"
              value={data.c4}
              onChange={(v) => onChange("c4", v)}
              data-ocid="c4.radio"
              options={[
                { value: "No", label: "No" },
                { value: "Yes", label: "Yes" },
              ]}
            />
            {data.c4 === "Yes" && (
              <div className="mt-3 ml-4 p-3 bg-accent/30 rounded-md border border-border">
                <Label className="text-sm font-medium block mb-1.5">
                  How many extra items?
                </Label>
                <Input
                  type="number"
                  placeholder="Number of extra items"
                  value={data.c4Extra}
                  onChange={(e) => onChange("c4Extra", e.target.value)}
                  className="w-40"
                  data-ocid="c4.input"
                  min="1"
                />
              </div>
            )}
            {errors.c4 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="c4.error_state"
              >
                {errors.c4}
              </p>
            )}
          </div>

          {/* C5 */}
          <div>
            <QuestionLabel
              code="C5"
              question="How did you feel AFTER the purchase?"
            />
            <RadioGroup
              name="c5"
              value={data.c5}
              onChange={(v) => onChange("c5", v)}
              data-ocid="c5.radio"
              options={[
                { value: "Very satisfied", label: "Very satisfied" },
                { value: "Somewhat satisfied", label: "Somewhat satisfied" },
                { value: "Neutral", label: "Neutral" },
                { value: "Somewhat guilty", label: "Somewhat guilty" },
                {
                  value: "Very guilty/regretful",
                  label: "Very guilty/regretful",
                },
              ]}
            />
            {errors.c5 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="c5.error_state"
              >
                {errors.c5}
              </p>
            )}
          </div>

          {/* C6 */}
          <div>
            <QuestionLabel
              code="C6"
              question="Would you make the same impulse purchase again?"
            />
            <RadioGroup
              name="c6"
              value={data.c6}
              onChange={(v) => onChange("c6", v)}
              data-ocid="c6.radio"
              options={[
                { value: "Definitely yes", label: "Definitely yes" },
                { value: "Probably yes", label: "Probably yes" },
                { value: "Not sure", label: "Not sure" },
                { value: "Probably no", label: "Probably no" },
                { value: "Definitely no", label: "Definitely no" },
              ]}
            />
            {errors.c6 && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="c6.error_state"
              >
                {errors.c6}
              </p>
            )}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
