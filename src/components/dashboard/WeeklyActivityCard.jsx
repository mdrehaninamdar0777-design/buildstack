import { ChevronDown } from "lucide-react";
import { Button, Card } from "@/components/ui";
import { cn } from "@/lib/utils";

import WeeklyActivityChart from "./WeeklyActivityChart";
import WeeklyActivitySummary from "./WeeklyActivitySummary";

export default function WeeklyActivityCard({
  data,
  summary,
  title = "Weekly Learning Activity",
  metric = "Hours",
  onViewInsights,
  mode = "full",
}) {
  const isPreview = mode === "preview";

  return (
    <Card
      className={cn(
        "border-neutral-200 bg-white",
        isPreview ? "p-3.5 sm:p-5 rounded-xl" : "p-5 sm:p-6 rounded-2xl"
      )}
    >
      <header
        className={cn(
          "flex items-center justify-between gap-3",
          isPreview ? "mb-3 sm:mb-4" : "mb-6 sm:mb-8"
        )}
      >
        <div className="min-w-0 flex-1">
          <h2
            className={cn(
              "font-semibold text-neutral-900 truncate leading-tight",
              isPreview ? "text-sm sm:text-base" : "text-lg sm:text-xl"
            )}
          >
            {title}
          </h2>

          <p
            className={cn(
              "text-neutral-500 leading-tight",
              isPreview ? "mt-0.5 text-xs" : "mt-1 text-sm"
            )}
          >
            {metric}
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          className={cn(
            "shrink-0 font-medium",
            isPreview ? "h-8 px-2.5 text-xs" : "h-9 px-3.5 text-xs sm:text-sm"
          )}
        >
          <span>{metric}</span>
          <ChevronDown className="ml-1.5 h-3.5 w-3.5 text-neutral-500" />
        </Button>
      </header>

      <WeeklyActivityChart
        data={data}
        mode={mode}
      />

      {!isPreview && summary && (
        <WeeklyActivitySummary
          title={summary.title}
          description={summary.description}
          actionLabel={summary.actionLabel}
          onAction={onViewInsights}
        />
      )}
    </Card>
  );
}
