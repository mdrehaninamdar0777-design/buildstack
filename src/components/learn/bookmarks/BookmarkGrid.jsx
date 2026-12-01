import Link from "next/link";
import BookmarkCard from "./BookmarkCard";

function SectionHeader({ title, href }) {
  return (
    <div className="mb-4 flex items-center justify-between">
      <h2 className="text-lg font-semibold text-neutral-900">{title}</h2>
      <Link
        href={href}
        className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition"
      >
        Explore more
      </Link>
    </div>
  );
}

export default function BookmarkGrid({ bookmarks, onRemove }) {
  const skills = bookmarks.filter((b) => b.type === "skill");
  const roadmaps = bookmarks.filter((b) => b.type === "roadmap");
  const resources = bookmarks.filter((b) => b.type === "resource");

  if (bookmarks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 px-6 py-16 text-center">
        <h2 className="text-lg font-semibold text-neutral-900">
          No bookmarks found
        </h2>
        <p className="mt-2 text-sm text-neutral-500">
          Start bookmarking skills, roadmaps, and resources to see them here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      {skills.length > 0 && (
        <section>
          <SectionHeader title="Skills" href="/learn/skills" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {skills.map((bookmark) => (
              <BookmarkCard key={bookmark.id} bookmark={bookmark} onRemove={onRemove} />
            ))}
          </div>
        </section>
      )}

      {roadmaps.length > 0 && (
        <section>
          <SectionHeader title="Roadmaps" href="/learn/roadmaps" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {roadmaps.map((bookmark) => (
              <BookmarkCard key={bookmark.id} bookmark={bookmark} onRemove={onRemove} />
            ))}
          </div>
        </section>
      )}

      {resources.length > 0 && (
        <section>
          <SectionHeader title="Resources" href="/learn" />
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {resources.map((bookmark) => (
              <BookmarkCard key={bookmark.id} bookmark={bookmark} onRemove={onRemove} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}