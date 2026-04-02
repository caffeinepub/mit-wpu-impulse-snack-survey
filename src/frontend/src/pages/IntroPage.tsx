import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionCard } from "../components/SectionCard";

interface IntroPageProps {
  fullName: string;
  contact: string;
  onFullNameChange: (v: string) => void;
  onContactChange: (v: string) => void;
  errors: Record<string, string>;
}

export function IntroPage({
  fullName,
  contact,
  onFullNameChange,
  onContactChange,
  errors,
}: IntroPageProps) {
  return (
    <div className="animate-fade-in">
      <SectionCard
        title="Participant Information"
        subtitle="Please fill in your details to begin the survey"
      >
        <div className="space-y-5">
          <div>
            <Label
              htmlFor="fullName"
              className="text-sm font-semibold mb-1.5 block"
            >
              Full Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => onFullNameChange(e.target.value)}
              className={errors.fullName ? "border-destructive" : ""}
              data-ocid="intro.input"
            />
            {errors.fullName && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="intro.error_state"
              >
                {errors.fullName}
              </p>
            )}
          </div>
          <div>
            <Label
              htmlFor="contact"
              className="text-sm font-semibold mb-1.5 block"
            >
              Contact (Phone / Email){" "}
              <span className="text-destructive">*</span>
            </Label>
            <Input
              id="contact"
              type="text"
              placeholder="Phone number or email address"
              value={contact}
              onChange={(e) => onContactChange(e.target.value)}
              className={errors.contact ? "border-destructive" : ""}
              data-ocid="contact.input"
            />
            {errors.contact && (
              <p
                className="text-destructive text-xs mt-1"
                data-ocid="contact.error_state"
              >
                {errors.contact}
              </p>
            )}
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
