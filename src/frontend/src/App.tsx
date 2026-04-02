import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Loader2, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { ProgressBar } from "./components/ProgressBar";
import { SurveyHeader } from "./components/SurveyHeader";
import { useInternetIdentity } from "./hooks/useInternetIdentity";
import { useIsAdmin, useSubmitResponse } from "./hooks/useQueries";
import { AdminPage } from "./pages/AdminPage";
import { IntroPage } from "./pages/IntroPage";
import { SectionAPage } from "./pages/SectionAPage";
import { SectionBPage } from "./pages/SectionBPage";
import { SectionCPage } from "./pages/SectionCPage";
import { SectionDPage } from "./pages/SectionDPage";
import { ThankYouPage } from "./pages/ThankYouPage";

type Step = "intro" | "a" | "b" | "c" | "d" | "done";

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

interface SectionCData {
  c1: string;
  c2: string;
  c3: string;
  c4: string;
  c4Extra: string;
  c5: string;
  c6: string;
}

const DEFAULT_SECTION_A: SectionAData = {
  a1: "",
  a1Other: "",
  a2: "",
  a3: "",
  a4: "",
  a5: "",
  a6: {},
  a7: "",
};

const DEFAULT_SECTION_C: SectionCData = {
  c1: "",
  c2: "",
  c3: "",
  c4: "",
  c4Extra: "",
  c5: "",
  c6: "",
};

const IBT_CODES = ["IBT1", "IBT2", "IBT3", "IBT4", "IBT5"];
const DOP_CODES = ["DOP1", "DOP2", "DOP3", "DOP4", "DOP5"];
const PQF_CODES = ["PQF1", "PQF2", "PQF3", "PQF4"];
const AC_CODES = ["AC1", "AC2", "AC3", "AC4"];
const PE_CODES = ["PE1", "PE2", "PE3", "PE4"];
const MES_CODES = ["MES1", "MES2", "MES3", "MES4", "MES5", "MES6"];
const PRF_CODES = ["PRF1", "PRF2", "PRF3"];
const REQUIRED_B_CODES = [
  ...IBT_CODES,
  ...DOP_CODES,
  ...PQF_CODES,
  ...AC_CODES,
  ...PE_CODES,
  ...MES_CODES,
  ...PRF_CODES,
];
const D_CODES = ["D1", "D2", "D3", "D4", "D5", "D6", "D7", "D8", "D9", "D10"];

export default function App() {
  const [step, setStep] = useState<Step>("intro");
  const [showAdmin, setShowAdmin] = useState(false);

  // Form state
  const [fullName, setFullName] = useState("");
  const [contact, setContact] = useState("");
  const [sectionA, setSectionA] = useState<SectionAData>(DEFAULT_SECTION_A);
  const [sectionB, setSectionB] = useState<Record<string, number>>({});
  const [sectionC, setSectionC] = useState<SectionCData>(DEFAULT_SECTION_C);
  const [sectionD, setSectionD] = useState<Record<string, number>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { mutateAsync: submitResponse, isPending } = useSubmitResponse();
  const { login, loginStatus, identity } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();

  const clearErrors = () => setErrors({});

  // Validation helpers
  const validateIntro = () => {
    const errs: Record<string, string> = {};
    if (!fullName.trim()) errs.fullName = "Full name is required.";
    if (!contact.trim()) errs.contact = "Contact (phone or email) is required.";
    return errs;
  };

  const validateSectionA = () => {
    const errs: Record<string, string> = {};
    if (!sectionA.a1) errs.a1 = "Please select an option.";
    if (sectionA.a1 === "Other" && !sectionA.a1Other.trim())
      errs.a1 = "Please specify your role.";
    if (!sectionA.a2) errs.a2 = "Please select your accommodation status.";
    if (!sectionA.a3) errs.a3 = "Please select your age group.";
    if (!sectionA.a4) errs.a4 = "Please select your gender.";
    if (!sectionA.a5) errs.a5 = "Please select your income range.";
    if (!sectionA.a7) errs.a7 = "Please select your ordering frequency.";
    return errs;
  };

  const validateSectionB = () => {
    const errs: Record<string, string> = {};
    const missing = REQUIRED_B_CODES.filter((code) => !sectionB[code]);
    if (missing.length > 0) {
      errs.section_b = `Please rate all required statements. Missing: ${missing.join(", ")}`;
    }
    return errs;
  };

  const validateSectionC = () => {
    const errs: Record<string, string> = {};
    if (!sectionC.c1.trim()) errs.c1 = "Please enter the item you purchased.";
    if (!sectionC.c2.trim()) errs.c2 = "Please enter the approximate price.";
    if (!sectionC.c3) errs.c3 = "Please select the time of order.";
    if (!sectionC.c4) errs.c4 = "Please select an option.";
    if (!sectionC.c5)
      errs.c5 = "Please select how you felt after the purchase.";
    if (!sectionC.c6) errs.c6 = "Please select your answer.";
    return errs;
  };

  const validateSectionD = () => {
    const errs: Record<string, string> = {};
    const missing = D_CODES.filter((code) => !sectionD[code]);
    if (missing.length > 0) {
      errs.section_d = `Please rate all categories. Missing: ${missing.join(", ")}`;
    }
    return errs;
  };

  const handleNext = async () => {
    clearErrors();
    let errs: Record<string, string> = {};

    if (step === "intro") {
      errs = validateIntro();
      if (Object.keys(errs).length === 0) setStep("a");
    } else if (step === "a") {
      errs = validateSectionA();
      if (Object.keys(errs).length === 0) setStep("b");
    } else if (step === "b") {
      errs = validateSectionB();
      if (Object.keys(errs).length === 0) setStep("c");
    } else if (step === "c") {
      errs = validateSectionC();
      if (Object.keys(errs).length === 0) setStep("d");
    } else if (step === "d") {
      errs = validateSectionD();
      if (Object.keys(errs).length === 0) {
        await handleSubmit();
      }
    }

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    clearErrors();
    const order: Step[] = ["intro", "a", "b", "c", "d", "done"];
    const idx = order.indexOf(step);
    if (idx > 0) setStep(order[idx - 1]);
  };

  const handleSubmit = async () => {
    // Build responseData
    const responseData = JSON.stringify({
      // Section A
      a1: sectionA.a1 === "Other" ? sectionA.a1Other || "Other" : sectionA.a1,
      a2: sectionA.a2,
      a3: sectionA.a3,
      a4: sectionA.a4,
      a5: sectionA.a5,
      a6: sectionA.a6,
      a7: sectionA.a7,
      // Section B
      ...sectionB,
      // Section C
      c1: sectionC.c1,
      c2: sectionC.c2,
      c3: sectionC.c3,
      c4: sectionC.c4,
      c4Extra: sectionC.c4 === "Yes" ? sectionC.c4Extra : "",
      c5: sectionC.c5,
      c6: sectionC.c6,
      // Section D
      ...sectionD,
    });

    try {
      await submitResponse({ fullName, contact, responseData });
      setStep("done");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      toast.error("Submission failed. Please try again.");
      console.error(err);
    }
  };

  const handleAdminClick = async () => {
    if (!identity) {
      await login();
    } else {
      setShowAdmin(true);
    }
  };

  // After login succeeds, check admin status
  const handleAdminLoginCheck = async () => {
    if (identity && isAdmin) {
      setShowAdmin(true);
    } else if (identity && isAdmin === false) {
      toast.error("You do not have admin access.");
    }
  };

  // Watch for login success
  const wasLoggingIn = loginStatus === "logging-in";

  if (loginStatus === "success" && wasLoggingIn) {
    handleAdminLoginCheck();
  }

  const isLoggingIn = loginStatus === "logging-in";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Toaster richColors position="top-center" />

      {/* Survey Header */}
      {!showAdmin && <SurveyHeader />}

      {/* Admin Bar */}
      {showAdmin ? (
        <div className="bg-[oklch(0.28_0.12_255)] text-white">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div>
              <p className="text-xs text-white/60 uppercase tracking-wide font-medium">
                MIT World Peace University
              </p>
              <h1 className="text-lg font-semibold">Survey Admin Dashboard</h1>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAdmin(false)}
              className="border-white/30 text-white hover:bg-white/10 hover:text-white bg-transparent"
              data-ocid="admin.cancel_button"
            >
              ← Back to Survey
            </Button>
          </div>
        </div>
      ) : (
        /* Admin link in top-right */
        step !== "done" && (
          <div className="bg-white border-b border-border">
            <div className="max-w-3xl mx-auto px-4 py-2 flex justify-end">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleAdminClick}
                disabled={isLoggingIn}
                className="text-xs text-muted-foreground hover:text-foreground"
                data-ocid="admin.open_modal_button"
              >
                {isLoggingIn ? (
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                ) : (
                  <Shield className="w-3 h-3 mr-1" />
                )}
                Admin
              </Button>
            </div>
          </div>
        )
      )}

      {/* After login - check admin & auto-show admin view */}
      {identity && isAdmin === true && !showAdmin && step !== "done" && (
        <div className="bg-accent/30 border-b border-border">
          <div className="max-w-3xl mx-auto px-4 py-2 flex items-center justify-between">
            <p className="text-xs text-foreground">
              You are logged in as Admin.
            </p>
            <Button
              size="sm"
              variant="outline"
              className="text-xs"
              onClick={() => setShowAdmin(true)}
              data-ocid="admin.secondary_button"
            >
              View Responses
            </Button>
          </div>
        </div>
      )}

      {/* Main content */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-6">
        {showAdmin ? (
          <div className="max-w-6xl mx-auto">
            <AdminPage />
          </div>
        ) : (
          <>
            {/* Progress bar */}
            {step !== "done" && <ProgressBar currentStep={step} />}

            <div className="mt-6">
              {step === "intro" && (
                <IntroPage
                  fullName={fullName}
                  contact={contact}
                  onFullNameChange={setFullName}
                  onContactChange={setContact}
                  errors={errors}
                />
              )}

              {step === "a" && (
                <SectionAPage
                  data={sectionA}
                  onChange={(field, value) =>
                    setSectionA((prev) => ({ ...prev, [field]: value }))
                  }
                  errors={errors}
                />
              )}

              {step === "b" && (
                <SectionBPage
                  values={sectionB}
                  onChange={(code, value) =>
                    setSectionB((prev) => ({ ...prev, [code]: value }))
                  }
                  errors={errors}
                />
              )}

              {step === "c" && (
                <SectionCPage
                  data={sectionC}
                  onChange={(field, value) =>
                    setSectionC((prev) => ({ ...prev, [field]: value }))
                  }
                  errors={errors}
                />
              )}

              {step === "d" && (
                <SectionDPage
                  values={sectionD}
                  onChange={(code, value) =>
                    setSectionD((prev) => ({ ...prev, [code]: value }))
                  }
                  errors={errors}
                />
              )}

              {step === "done" && <ThankYouPage />}
            </div>

            {/* Navigation */}
            {step !== "done" && (
              <div className="flex items-center justify-between mt-6 pb-8">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={step === "intro" || isPending}
                  data-ocid="survey.secondary_button"
                >
                  ← Back
                </Button>

                <div className="flex items-center gap-3">
                  {Object.keys(errors).length > 0 && (
                    <p
                      className="text-destructive text-xs"
                      data-ocid="survey.error_state"
                    >
                      Please fix errors above.
                    </p>
                  )}
                  <Button
                    onClick={handleNext}
                    disabled={isPending}
                    className="min-w-[120px]"
                    data-ocid="survey.primary_button"
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />{" "}
                        Submitting…
                      </>
                    ) : step === "d" ? (
                      "Submit Survey"
                    ) : (
                      "Next →"
                    )}
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-4 mt-auto">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with ❤️ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
