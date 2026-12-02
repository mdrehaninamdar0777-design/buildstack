import {
  Brain,
  Code2,
  Link2,
  Video,
} from "lucide-react";

export default function SkillResourceCards({ skill, counts, onSelectTab }) {
  const name = skill.name || "React";

  const cards = [
    {
      tabId: "videos",
      icon: Video,
      title: "Video Lectures",
      countLabel:
        typeof counts?.video === "number"
          ? `${counts.video} ${counts.video === 1 ? "Tutorial" : "Tutorials"}`
          : null,
      description: `Watch step-by-step video lectures to learn ${name} visually and practically.`,
      action: "Browse Videos",
    },
    {
      tabId: "documentation",
      icon: Link2,
      title: "Documentation",
      countLabel:
        typeof counts?.documentation === "number"
          ? `${counts.documentation} ${counts.documentation === 1 ? "Guide" : "Guides"}`
          : null,
      description: `Access official ${name} documentation and trusted resources.`,
      action: "View Documentation",
    },
    {
      tabId: "quiz",
      icon: Brain,
      title: "Quiz",
      countLabel:
        typeof counts?.quiz === "number"
          ? `${counts.quiz} ${counts.quiz === 1 ? "Question" : "Questions"}`
          : null,
      description: "Test your understanding with quizzes and track your progress.",
      action: "Start Quiz",
    },
    {
      tabId: "practice",
      icon: Code2,
      title: "Practice",
      countLabel:
        typeof counts?.practice === "number"
          ? `${counts.practice} ${counts.practice === 1 ? "Challenge" : "Challenges"}`
          : null,
      description: "Solve practice questions and coding challenges to strengthen your skills.",
      action: "Start Practice",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 shadow-2xs"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <Icon className="h-6 w-6 text-neutral-800" />
                {card.countLabel && (
                  <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-[11px] font-semibold text-neutral-600">
                    {card.countLabel}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-semibold text-neutral-900">
                {card.title}
              </h3>

              <p className="mt-2 text-xs leading-5 text-neutral-500">
                {card.description}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onSelectTab?.(card.tabId)}
              className="mt-5 w-fit rounded-xl border border-neutral-200 px-3.5 py-2 text-xs font-semibold text-neutral-800 transition hover:bg-neutral-50 hover:border-neutral-300"
            >
              {card.action} →
            </button>
          </div>
        );
      })}
    </div>
  );
}