"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Code2,
  FileText,
  Lightbulb,
} from "lucide-react";

export default function NotesSection({ notes = [] }) {
  const hasNotes = Array.isArray(notes) && notes.length > 0;
  const [expandedId, setExpandedId] = useState(() => notes[0]?.id || null);

  const toggleTopic = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="p-5 sm:p-6">
      {/* Header */}
      <div className="rounded-xl border border-neutral-200 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <FileText className="h-5 w-5 text-neutral-700" />

            <div>
              <h3 className="font-semibold text-neutral-900">
                Structured Study Notes
              </h3>

              <p className="mt-1 text-sm text-neutral-500">
                {hasNotes
                  ? `${notes.length} foundational study ${
                      notes.length === 1 ? "topic" : "topics"
                    } covering core concepts, examples, and pitfalls.`
                  : "Curated study notes for this skill are coming soon."}
              </p>
            </div>
          </div>

          {hasNotes && (
            <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-700">
              {notes.length} {notes.length === 1 ? "Topic" : "Topics"}
            </span>
          )}
        </div>
      </div>

      {/* Study Topics Accordion */}
      {hasNotes ? (
        <div className="mt-4 space-y-3">
          {notes.map((topic, index) => {
            const isOpen = expandedId === topic.id;
            return (
              <article
                key={topic.id}
                className="overflow-hidden rounded-2xl border border-neutral-200 bg-white transition"
              >
                <button
                  type="button"
                  onClick={() => toggleTopic(topic.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-neutral-50"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-900 text-xs font-bold text-white">
                      {index + 1}
                    </span>

                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-neutral-900 sm:text-base">
                        {topic.title}
                      </h4>
                      {!isOpen && topic.explanation && (
                        <p className="mt-0.5 line-clamp-1 text-xs text-neutral-500">
                          {topic.explanation}
                        </p>
                      )}
                    </div>
                  </div>

                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="space-y-5 border-t border-neutral-100 px-5 py-5">
                    {/* Conceptual Explanation */}
                    <div>
                      <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                        <BookOpen className="h-3.5 w-3.5" />
                        Concept Overview
                      </h5>
                      <p className="mt-2 text-sm leading-6 text-neutral-700">
                        {topic.explanation}
                      </p>
                    </div>

                    {/* Key Concepts */}
                    {topic.keyConcepts?.length > 0 && (
                      <div>
                        <h5 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                          Key Concepts
                        </h5>
                        <ul className="mt-2 space-y-1.5">
                          {topic.keyConcepts.map((concept) => (
                            <li
                              key={concept}
                              className="flex items-start gap-2 text-xs leading-5 text-neutral-700 sm:text-sm"
                            >
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
                              <span>{concept}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Syntax / Formulas */}
                    {topic.syntaxOrFormulas?.code && (
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h5 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-500">
                            <Code2 className="h-3.5 w-3.5" />
                            {topic.syntaxOrFormulas.label || "Syntax & Formulas"}
                          </h5>
                          {topic.syntaxOrFormulas.language && (
                            <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold uppercase text-neutral-600">
                              {topic.syntaxOrFormulas.language}
                            </span>
                          )}
                        </div>
                        <pre className="mt-2 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-950 p-4 font-mono text-xs leading-5 text-emerald-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-emerald-400">
                          <code>{topic.syntaxOrFormulas.code}</code>
                        </pre>
                      </div>
                    )}

                    {/* Practical Example */}
                    {topic.example?.code && (
                      <div className="rounded-xl border border-neutral-200 bg-neutral-50/60 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <h5 className="text-xs font-bold text-neutral-900 sm:text-sm">
                            Example: {topic.example.title}
                          </h5>
                          {topic.example.language && (
                            <span className="rounded-md bg-white px-2 py-0.5 text-[10px] font-semibold uppercase text-neutral-600 border border-neutral-200">
                              {topic.example.language}
                            </span>
                          )}
                        </div>
                        <pre className="mt-2.5 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-950 p-4 font-mono text-xs leading-5 text-emerald-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-emerald-400">
                          <code>{topic.example.code}</code>
                        </pre>
                        {topic.example.explanation && (
                          <p className="mt-2.5 text-xs leading-5 text-neutral-600">
                            {topic.example.explanation}
                          </p>
                        )}
                      </div>
                    )}

                    {/* Common Mistakes & Key Takeaways */}
                    <div className="grid gap-4 md:grid-cols-2">
                      {topic.commonMistakes?.length > 0 && (
                        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 dark:border-amber-900/60 dark:bg-amber-950/30">
                          <h5 className="flex items-center gap-1.5 text-xs font-bold text-amber-800 dark:text-amber-300">
                            <AlertTriangle className="h-3.5 w-3.5" />
                            Common Mistakes
                          </h5>
                          <ul className="mt-2 space-y-1.5">
                            {topic.commonMistakes.map((mistake) => (
                              <li
                                key={mistake}
                                className="flex items-start gap-2 text-xs leading-5 text-amber-900 dark:text-amber-200"
                              >
                                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400" />
                                <span>{mistake}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {topic.keyTakeaways?.length > 0 && (
                        <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 dark:border-emerald-900/60 dark:bg-emerald-950/30">
                          <h5 className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-300">
                            <Lightbulb className="h-3.5 w-3.5" />
                            Key Takeaways
                          </h5>
                          <ul className="mt-2 space-y-1.5">
                            {topic.keyTakeaways.map((takeaway) => (
                              <li
                                key={takeaway}
                                className="flex items-start gap-2 text-xs leading-5 text-emerald-900 dark:text-emerald-200"
                              >
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                <span>{takeaway}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <div className="mt-3 rounded-xl border border-dashed border-neutral-200 bg-neutral-50/50 px-4 py-8 text-center">
          <p className="text-sm font-medium text-neutral-700">
            No curated study notes published for this skill yet.
          </p>
          <p className="mt-1 text-xs text-neutral-500">
            You can create and organize your own notes in Personal Study Notes below.
          </p>
        </div>
      )}

      {/* Personal Notes Separation CTA */}
      <div className="mt-5 flex flex-col items-center justify-between gap-3 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 sm:flex-row">
        <p className="text-xs text-neutral-600">
          Want to save your own summaries or code snippets? Personal notes are stored privately in your account.
        </p>
        <Link
          href="/notes"
          className="shrink-0 rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-neutral-800"
        >
          My Personal Study Notes →
        </Link>
      </div>
    </div>
  );
}
