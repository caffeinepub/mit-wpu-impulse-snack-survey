type Step = {
  id: string;
  label: string;
};

const STEPS: Step[] = [
  { id: "intro", label: "Intro" },
  { id: "a", label: "Section A" },
  { id: "b", label: "Section B" },
  { id: "c", label: "Section C" },
  { id: "d", label: "Section D" },
  { id: "done", label: "Done" },
];

interface ProgressBarProps {
  currentStep: string;
}

export function ProgressBar({ currentStep }: ProgressBarProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
  const progress = (currentIndex / (STEPS.length - 1)) * 100;

  return (
    <div className="bg-white border-b border-border sticky top-0 z-10 shadow-xs">
      <div className="max-w-3xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          {STEPS.map((step, idx) => (
            <div
              key={step.id}
              className={`flex items-center gap-1 text-xs font-medium transition-colors ${
                idx <= currentIndex ? "text-primary" : "text-muted-foreground"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  idx < currentIndex
                    ? "bg-primary text-primary-foreground"
                    : idx === currentIndex
                      ? "bg-primary text-primary-foreground ring-2 ring-primary/30"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {idx < currentIndex ? "✓" : idx + 1}
              </span>
              <span className="hidden sm:inline">{step.label}</span>
            </div>
          ))}
        </div>
        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
