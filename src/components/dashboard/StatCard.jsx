import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendColor = "text-emerald-600",
  className,
  mode = "full",
}) {
  const isPreview = mode === "preview";

  return (
    <Card
      className={cn(
        "flex flex-col justify-between border-neutral-200 bg-white transition-all duration-200 hover:shadow-xs",
        isPreview
          ? "min-w-0 p-3 sm:p-3.5 rounded-xl"
          : "min-w-0 p-5 sm:p-6 rounded-2xl",
        className
      )}
    >
      {/* Top Row: Icon + Trend Badge */}
      <div className="flex items-center justify-between gap-1.5 w-full">
        {Icon && (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-neutral-900",
              isPreview ? "h-8 w-8 p-1.5" : "h-11 w-11 p-2.5"
            )}
          >
            <Icon
              className={cn(
                "h-full w-full",
                isPreview ? "h-4 w-4" : "h-5 w-5"
              )}
            />
          </div>
        )}

        {trend && (
          <div
            className={cn(
              "inline-flex shrink-0 items-center gap-1 font-semibold rounded-full",
              trend === "0%"
                ? "bg-neutral-100 text-neutral-600 px-1.5 py-0.5"
                : "bg-emerald-50 text-emerald-700 border border-emerald-100/80 px-1.5 py-0.5",
              isPreview
                ? "text-[10px] leading-tight"
                : "text-xs px-2.5 py-1",
              trendColor
            )}
          >
            {trend !== "0%" && (
              <TrendingUp
                className={cn(
                  "shrink-0",
                  isPreview ? "h-2.5 w-2.5" : "h-3.5 w-3.5"
                )}
              />
            )}
            <span className="whitespace-nowrap">{trend}</span>
          </div>
        )}
      </div>

      {/* Main Content: Title, Large Value, Subtitle */}
      <div className={cn("min-w-0 w-full", isPreview ? "mt-2.5" : "mt-4")}>
        <p
          className={cn(
            "font-medium text-neutral-500 leading-snug",
            isPreview
              ? "text-[11px] sm:text-xs line-clamp-1"
              : "text-sm truncate"
          )}
          title={title}
        >
          {title}
        </p>

        <h3
          className={cn(
            "font-bold tracking-tight text-neutral-900 leading-tight",
            isPreview
              ? "mt-1 text-base sm:text-lg lg:text-xl truncate"
              : "mt-1.5 text-2xl sm:text-3xl truncate"
          )}
        >
          {value}
        </h3>

        {subtitle && (
          <p
            className={cn(
              "text-neutral-400 leading-tight truncate",
              isPreview
                ? "mt-1 text-[10px]"
                : "mt-1.5 text-xs"
            )}
            title={subtitle}
          >
            {subtitle}
          </p>
        )}
      </div>
    </Card>
  );
}
