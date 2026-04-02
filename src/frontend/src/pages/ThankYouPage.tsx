import { Skeleton } from "@/components/ui/skeleton";
import { CheckCircle2 } from "lucide-react";
import { useResponseCount } from "../hooks/useQueries";

export function ThankYouPage() {
  const { data: count, isLoading } = useResponseCount();

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        {/* Success banner */}
        <div className="bg-[oklch(0.28_0.12_255)] p-8 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-8 h-8 text-white" />
          </div>
          <h2 className="font-display text-2xl text-white font-normal mb-2">
            Thank You for Participating!
          </h2>
          <p className="text-white/80 text-sm">
            Your response has been recorded successfully.
          </p>
        </div>

        <div className="p-8 text-center">
          <p className="text-foreground text-base leading-relaxed mb-6">
            Your responses are greatly valued and will contribute to
            understanding impulse buying behaviour in the growing quick-commerce
            sector in Pune.
          </p>

          <div className="inline-block bg-secondary/50 rounded-lg px-5 py-3 mb-6">
            <p className="text-muted-foreground text-sm">
              — MIT World Peace University, Pune
            </p>
          </div>

          {/* Response count */}
          <div className="border-t border-border pt-6">
            <p className="text-sm text-muted-foreground mb-1">
              Total Responses Submitted
            </p>
            {isLoading ? (
              <Skeleton
                className="h-8 w-16 mx-auto"
                data-ocid="thankyou.loading_state"
              />
            ) : (
              <p
                className="text-3xl font-bold text-primary"
                data-ocid="thankyou.card"
              >
                {count !== undefined ? Number(count).toLocaleString() : "—"}
              </p>
            )}
            <p className="text-xs text-muted-foreground mt-1">
              including your submission
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
