import { Calendar, Download } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function DashboardHeader({
  title,
  description,
  dateRange,
  mode = "full",
}) {
  const isPreview = mode === "preview";

  return (
    <header
      className={cn(
        "flex flex-col justify-between",
        isPreview
          ? "gap-2.5 sm:flex-row sm:items-center sm:gap-4"
          : "gap-4 sm:flex-row sm:items-center sm:gap-6"
      )}
    >
      <div className="min-w-0 flex-1">
        <h1
          className={cn(
            "font-bold tracking-tight text-neutral-900 leading-tight",
            isPreview ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"
          )}
        >
          {title}
        </h1>

        {description && (
          <p
            className={cn(
              "text-neutral-500",
              isPreview
                ? "mt-0.5 text-xs sm:text-sm line-clamp-1"
                : "mt-1.5 text-sm sm:text-base"
            )}
          >
            {description}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 shrink-0">
        <div
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white font-medium text-neutral-900 whitespace-nowrap",
            isPreview ? "h-8.5 px-2.5 sm:px-3 text-xs" : "h-11 px-4 text-sm"
          )}
        >
          <Calendar className={cn(isPreview ? "h-3.5 w-3.5" : "h-4 w-4", "shrink-0 text-neutral-500")} />
          <span className="whitespace-nowrap">{dateRange}</span>
        </div>

        <Button
          size={isPreview ? "sm" : "md"}
          disabled={!isPreview}
          title={!isPreview ? "Report export is not available in V1" : undefined}
          className={cn(
            "gap-2 whitespace-nowrap font-medium",
            isPreview && "h-8.5 px-2.5 sm:px-3 text-xs pointer-events-none"
          )}
        >
          <Download className={cn(isPreview ? "h-3.5 w-3.5" : "h-4 w-4", "shrink-0")} />
          <span className="whitespace-nowrap">Export Report</span>
        </Button>
      </div>
    </header>
  );
}
