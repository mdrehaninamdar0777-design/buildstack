"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const supportFaqs = [
  {
    id: "enrollment",
    question: "How do roadmap enrollment and lesson progress work?",
    answer:
      "Open any roadmap under Learn → Roadmaps and click Enroll (or check off a lesson directly). Completed lessons are saved to your account and automatically update your roadmap completion percentage, activity feed, and Dashboard metrics.",
  },
  {
    id: "quizzes",
    question: "How are quizzes and practice problems graded?",
    answer:
      "All quizzes and practice submissions are evaluated server-side. Quiz attempts record your percentage score and answer explanations, and scores of 70% or higher count as passing (80%+ unlocks the quiz badge).",
  },
  {
    id: "notes-bookmarks",
    question: "Where can I manage my saved bookmarks and personal notes?",
    answer:
      "Bookmarks can be saved on roadmaps or skills and managed from Learn → Bookmarks. Personal notes can be created, edited, tagged, searched, and deleted from the Notes page.",
  },
  {
    id: "account-password",
    question: "How do I update my profile or change my password?",
    answer:
      "Open your avatar menu in the top navigation bar to access View Profile, Edit Profile, Settings, or Change Password. Password changes apply to email/password accounts; Google sign-in accounts manage credentials through Google.",
  },
];

export default function SupportFaq() {
  const [openId, setOpenId] = useState("enrollment");

  return (
    <div className="space-y-4">
      {supportFaqs.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-neutral-200 bg-white transition hover:border-neutral-300"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 p-5 text-left sm:p-6"
            >
              <span className="text-sm font-semibold text-neutral-900 sm:text-base">
                {item.question}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-neutral-500 transition-transform duration-200 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="border-t border-neutral-100 px-5 pb-5 pt-4 text-sm leading-6 text-neutral-600 sm:px-6">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
