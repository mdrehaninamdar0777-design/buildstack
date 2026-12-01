import DomainCard from "./DomainCard";

export default function DomainGrid({
  domains = [],
  viewMode = "grid",
  onResetFilters,
}) {
  if (!domains.length) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 bg-white px-6 py-16 text-center">
        <h3 className="text-lg font-semibold text-neutral-900">
          No domains found
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-neutral-500">
          No learning domains match the selected filter right now.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 inline-flex items-center justify-center rounded-xl bg-black px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800"
          >
            Show All Domains
          </button>
        )}
      </div>
    );
  }

  if (viewMode === "list") {
    return (
      <div className="flex flex-col gap-3">
        {domains.map((domain) => (
          <DomainCard
            key={domain.id}
            domain={domain}
            viewMode="list"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
      {domains.map((domain) => (
        <DomainCard
          key={domain.id}
          domain={domain}
          viewMode="grid"
        />
      ))}
    </div>
  );
}
