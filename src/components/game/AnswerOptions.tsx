import { motion } from "framer-motion";
import type { LevelOption } from "../../types/game";

interface AnswerOptionsProps {
  options: LevelOption[];
  onSelect: (optionId: string) => void;
  disabled: boolean;
  selectedOptionId: string | null;
  prompt: string;
}

function getCountItem(prompt: string) {
  if (prompt.includes("橘子")) return "🍊";
  if (prompt.includes("椰子")) return "🥥";
  if (prompt.includes("鳳梨")) return "🍍";
  if (prompt.includes("泡泡")) return "🫧";
  return "⭐";
}

function RacerTruck({
  color,
  size = "md"
}: {
  color: string;
  size?: "sm" | "md" | "lg";
}) {
  const width = size === "lg" ? 170 : size === "sm" ? 108 : 138;
  const height = size === "lg" ? 92 : size === "sm" ? 62 : 76;

  return (
    <svg viewBox="0 0 220 120" width={width} height={height} aria-hidden>
      <rect x="44" y="50" width="122" height="36" rx="14" fill={color} stroke="#1f2937" strokeWidth="5" />
      <rect x="126" y="28" width="47" height="32" rx="10" fill={color} stroke="#1f2937" strokeWidth="5" />
      <rect x="133" y="34" width="31" height="15" rx="5" fill="#bfdbfe" stroke="#1f2937" strokeWidth="3" />
      <path d="M46 66 L94 66 L84 78 L46 78 Z" fill="#f97316" opacity="0.95" />
      <circle cx="80" cy="92" r="20" fill="#111827" />
      <circle cx="80" cy="92" r="10" fill="#e5e7eb" />
      <circle cx="151" cy="92" r="20" fill="#111827" />
      <circle cx="151" cy="92" r="10" fill="#e5e7eb" />
      <rect x="95" y="84" width="40" height="6" rx="3" fill="#1f2937" />
      <circle cx="55" cy="62" r="3" fill="#ffffff" />
    </svg>
  );
}

function renderVisual(option: LevelOption, prompt: string) {
  if (!option.visual) return null;

  if (option.visual.kind === "color") {
    return (
      <div className="mb-2 flex min-h-24 items-center justify-center rounded-xl bg-white/75 py-2">
        <RacerTruck color={option.visual.value} />
      </div>
    );
  }

  if (option.visual.kind === "shape") {
    return (
      <div className="mb-2 rounded-xl bg-white/75 py-3">
        <p className="text-5xl leading-none text-navyText" aria-hidden>
          {option.visual.value}
        </p>
      </div>
    );
  }

  if (option.visual.kind === "size") {
    const isLarge = option.visual.value === "large";
    return (
      <div className="mb-2 flex min-h-24 items-center justify-center rounded-xl bg-white/75 py-2">
        <RacerTruck color="#f59e0b" size={isLarge ? "lg" : "sm"} />
      </div>
    );
  }

  if (option.visual.kind === "count") {
    const count = Number(option.visual.value);
    const safeCount = Number.isFinite(count) ? Math.max(1, Math.min(6, count)) : 1;
    const token = getCountItem(prompt);
    return (
      <div className="mb-2 rounded-xl bg-white/75 py-3" aria-hidden>
        <p className="text-4xl leading-none tracking-[0.18em] text-navyText">
          {Array.from({ length: safeCount }, () => token).join("")}
        </p>
      </div>
    );
  }

  if (option.visual.kind === "number") {
    return (
      <div className="mb-2 rounded-xl bg-white/75 py-3" aria-hidden>
        <p className="text-5xl font-extrabold leading-none text-navyText">{option.visual.value}</p>
      </div>
    );
  }

  return null;
}

export function AnswerOptions({
  options,
  onSelect,
  disabled,
  selectedOptionId,
  prompt
}: AnswerOptionsProps) {
  return (
    <div className="grid gap-3">
      {options.map((option, index) => {
        const selected = selectedOptionId === option.id;
        return (
          <motion.button
            key={option.id}
            type="button"
            onClick={() => onSelect(option.id)}
            disabled={disabled}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index, duration: 0.25 }}
            whileHover={disabled ? undefined : { scale: 1.01, y: -2 }}
            whileTap={disabled ? undefined : { scale: 0.98 }}
            className={`rounded-kid border-4 px-5 py-4 text-2xl font-extrabold shadow-toy transition ${
              selected
                ? "border-navyText bg-sky-200 text-navyText"
                : "border-white bg-sunPop text-navyText hover:brightness-105"
            } disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {renderVisual(option, prompt)}
            <span>{option.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
