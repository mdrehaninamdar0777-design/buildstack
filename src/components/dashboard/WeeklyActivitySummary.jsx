import { TrendingUp } from "lucide-react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function WeeklyActivitySummary({
  title,
  description,
  actionLabel,
  actionHref = "/learn",
  onAction,
  className,
}) {
  return (
    <div
      className={cn(
        "mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl bg-neutral-50 p-4 sm:p-5 border border-neutral-100",
        className
      )}
    >
      <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
        <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100">
          <TrendingUp className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
        </div>

        <div className="min-w-0">
          <h3 className="font-semibold text-neutral-900 text-sm sm:text-base leading-tight truncate">
            {title}
          </h3>

          <p className="mt-0.5 text-xs sm:text-sm text-neutral-500 line-clamp-1">
            {description}
          </p>
        </div>
      </div>

      {actionLabel && (
        <Button
          variant="secondary"
          size="sm"
          href={!onAction ? actionHref : undefined}
          onClick={onAction}
          className="self-start sm:self-auto shrink-0 whitespace-nowrap font-medium"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
