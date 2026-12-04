"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SearchBar({ className }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    router.push(trimmed ? `/search?q=${encodeURIComponent(trimmed)}` : "/search");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "hidden h-11 w-full min-w-0 max-w-[420px] items-center gap-2.5 rounded-full border border-neutral-200 bg-white px-4 transition-colors duration-200 ease-out focus-within:border-neutral-400 focus-within:ring-2 focus-within:ring-black/5 xl:flex",
        className
      )}
    >
      <Search className="h-[18px] w-[18px] shrink-0 text-neutral-400" aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search roadmaps, topics, resources..."
        aria-label="Search roadmaps, topics, resources"
        className="w-full min-w-0 bg-transparent text-sm text-neutral-700 placeholder:text-neutral-400 focus:outline-none"
      />
    </form>
  );
}

export function MobileSearchTrigger({ className }) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push("/search")}
      aria-label="Open search"
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-neutral-700 transition-colors duration-200 ease-out hover:bg-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 xl:hidden",
        className
      )}
    >
      <Search className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
