import { motion } from "framer-motion";
import type { Level } from "../../types/game";

interface QuestionCardProps {
  level: Level;
  isSequenceMode: boolean;
  sequenceStepIndex: number;
  sequenceTotalSteps: number;
}

function getCountItem(prompt: string) {
  if (prompt.includes("橘子")) return "orange";
  if (prompt.includes("椰子")) return "coconut";
  if (prompt.includes("鳳梨")) return "pineapple";
  if (prompt.includes("泡泡")) return "bubble";
  return "star";
}

function FruitIcon({ kind, size = 32 }: { kind: string; size?: number }) {
  if (kind === "bubble") {
    return (
      <div
        className="rounded-full border border-sky-300 bg-sky-200/40"
        style={{ width: size, height: size }}
        aria-hidden
      />
    );
  }

  if (kind === "coconut") {
    return (
      <div
        className="rounded-full bg-[radial-gradient(circle_at_32%_30%,#fff7d6_0%,#d6a77c_45%,#8a5a3c_100%)]"
        style={{ width: size, height: size }}
        aria-hidden
      />
    );
  }

  if (kind === "pineapple") {
    return (
      <div className="relative" style={{ width: size, height: size }} aria-hidden>
        <div className="absolute left-[28%] top-0 h-2 w-4 rotate-[16deg] rounded bg-green-500" />
        <div className="absolute left-1/2 top-[10%] h-[84%] w-[78%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_32%,#fef08a_0%,#f59e0b_55%,#d97706_100%)]" />
      </div>
    );
  }

  if (kind === "star") {
    return (
      <div style={{ width: size, height: size }} className="text-center text-2xl leading-8 text-navyText" aria-hidden>
        ★
      </div>
    );
  }

  return (
    <div className="relative" style={{ width: size, height: size }} aria-hidden>
      <div className="absolute left-[62%] top-[6%] h-2 w-3 rotate-[28deg] rounded bg-green-500" />
      <div className="absolute left-1/2 top-[10%] h-[84%] w-[84%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fde68a_0%,#f59e0b_50%,#ea580c_100%)]" />
    </div>
  );
}

function CountScene({ prompt }: { prompt: string }) {
  const nums = [...prompt.matchAll(/\d+/g)].map((m) => Number.parseInt(m[0], 10));
  const base = Math.max(1, Math.min(5, nums[0] ?? 3));
  const add = Math.max(1, Math.min(2, nums[1] ?? 1));
  const item = getCountItem(prompt);

  return (
    <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
      <p className="mb-2 text-center text-sm font-bold text-sky-700">雙車道觀察：先看下方 3 顆，再看上方小貨車掉下 1 顆</p>

      <div className="relative mx-auto h-44 max-w-3xl overflow-hidden rounded-3xl border-2 border-sky-100 bg-[linear-gradient(180deg,#c7d2fe_0%,#dbeafe_45%,#dbeafe_100%)]">
        <div className="absolute left-4 right-4 top-14 h-20 rounded-2xl bg-slate-500/90" />
        <div className="absolute left-4 right-4 top-[96px] h-[3px] rounded bg-yellow-200" />
        <div className="absolute left-4 right-4 top-[101px] h-[3px] rounded bg-yellow-200" />
        <div className="absolute left-4 right-4 top-[120px] h-20 rounded-2xl bg-slate-500/90" />
        <div className="absolute left-6 right-6 top-[78px] h-[2px] bg-white/65" />
        <div className="absolute left-6 right-6 top-[160px] h-[2px] bg-white/65" />

        {Array.from({ length: base }).map((_, i) => (
          <motion.div
            key={`base-${i}`}
            className="absolute top-[122px]"
            style={{ left: `${26 + i * 14}%` }}
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1, delay: i * 0.08, repeat: Infinity }}
          >
            <FruitIcon kind={item} size={36} />
          </motion.div>
        ))}

        <motion.div
          className="absolute top-[68px] h-8 w-20 rounded-xl border-[5px] border-slate-800 bg-orange-400"
          animate={{ x: ["-16%", "90%"] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
          aria-hidden
        >
          <div className="absolute -top-4 left-3 h-4 w-10 rounded bg-orange-300" />
          <div className="absolute bottom-[-5px] left-2 h-4 w-4 rounded-full bg-slate-900" />
          <div className="absolute bottom-[-5px] right-2 h-4 w-4 rounded-full bg-slate-900" />
          <div className="absolute -top-9 right-0">
            <FruitIcon kind={item} size={24} />
          </div>
        </motion.div>

        {Array.from({ length: add }).map((_, i) => (
          <motion.div
            key={`drop-${i}`}
            className="absolute"
            animate={{
              x: ["8%", "22%", "36%", "51%", "67%", "79%", "79%"],
              y: [40, 40, 40, 40, 40, 40, 120],
              opacity: [0, 0, 0, 0, 0, 1, 1]
            }}
            transition={{
              duration: 3.2,
              delay: i * 0.1,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.2, 0.38, 0.56, 0.74, 0.9, 1]
            }}
          >
            <FruitIcon kind={item} size={34} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SequenceScene({
  stepIndex,
  totalSteps
}: {
  stepIndex: number;
  totalSteps: number;
}) {
  const done = Math.min(stepIndex, totalSteps);
  return (
    <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
      <div className="mb-3 flex items-center justify-center gap-2">
        {Array.from({ length: totalSteps }).map((_, idx) => (
          <div
            key={idx}
            className={`h-8 w-8 rounded-full text-center text-sm font-extrabold leading-8 ${
              idx < done ? "bg-emerald-400 text-white" : idx === done ? "bg-amber-300 text-navyText" : "bg-slate-200 text-slate-600"
            }`}
          >
            {idx + 1}
          </div>
        ))}
      </div>

      <div className="mx-auto flex max-w-lg items-center justify-center rounded-2xl border-2 border-orange-200 bg-orange-50 p-4">
        <div className="relative h-28 w-56">
          <motion.div
            className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-amber-700 ${
              done === 0 ? "h-14 w-14 bg-amber-300" : "h-16 w-44 bg-amber-200"
            }`}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 1.1, repeat: Infinity }}
          />

          {done >= 1 ? (
            <motion.div
              className="absolute left-1/2 top-1/2 h-14 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500/85"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            />
          ) : null}

          {done >= 2
            ? Array.from({ length: 12 }).map((_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-lg"
                  style={{
                    left: `${18 + (i % 6) * 12}%`,
                    top: `${24 + Math.floor(i / 6) * 22}%`
                  }}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: [0, 1, 1], y: [0, 2, 0] }}
                  transition={{ duration: 0.7, delay: i * 0.04 }}
                >
                  🧀
                </motion.span>
              ))
            : null}
        </div>
      </div>
    </div>
  );
}

function BirdWithCandy({
  className,
  candy,
  delay = 0
}: {
  className?: string;
  candy: "square" | "triangle" | "circle";
  delay?: number;
}) {
  return (
    <motion.div
      className={`${className ?? ""} z-20`}
      animate={{ x: [0, 34, 0], y: [0, -5, 0] }}
      transition={{ duration: 2.2, delay, repeat: Infinity }}
      aria-hidden
    >
      <div className="relative">
        <span className="text-4xl leading-none">🐦</span>

        {candy === "square" ? (
          <span className="absolute -right-2 top-4 h-3 w-3 rounded-[2px] bg-pink-400 shadow-sm" />
        ) : null}
        {candy === "triangle" ? (
          <span
            className="absolute -right-2 top-4 h-0 w-0 border-l-[7px] border-r-[7px] border-b-[11px] border-l-transparent border-r-transparent border-b-violet-500"
          />
        ) : null}
        {candy === "circle" ? (
          <span className="absolute -right-2 top-4 h-3 w-3 rounded-full bg-emerald-500 shadow-sm" />
        ) : null}
      </div>
    </motion.div>
  );
}

function AirplaneCandyScene() {
  return (
    <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
      <p className="mb-2 text-center text-sm font-bold text-sky-700">小鳥把不同形狀糖果帶來，找出和洞口一樣的那一塊</p>
      <div className="relative mx-auto h-44 max-w-3xl overflow-hidden rounded-3xl border-2 border-sky-100 bg-[linear-gradient(180deg,#dbeafe_0%,#eff6ff_65%,#fef3c7_100%)]">
        <BirdWithCandy className="absolute left-4 top-4" candy="square" />
        <BirdWithCandy className="absolute left-28 top-10" candy="triangle" delay={0.3} />
        <BirdWithCandy className="absolute left-52 top-5" candy="circle" delay={0.55} />

        <svg
          viewBox="0 0 560 170"
          className="absolute bottom-2 left-1/2 z-10 w-[94%] -translate-x-1/2"
          aria-hidden
        >
          <g>
            <ellipse cx="270" cy="118" rx="205" ry="34" fill="#6fa8ff" stroke="#1e3a8a" strokeWidth="5" />
            <path d="M432 118 L520 95 L540 110 L520 126 Z" fill="#6fa8ff" stroke="#1e3a8a" strokeWidth="5" />
            <path d="M124 108 L82 82 L120 82 L146 108 Z" fill="#4f7ed8" stroke="#1e3a8a" strokeWidth="5" />
            <path d="M210 102 L318 102 L286 74 L190 74 Z" fill="#4f7ed8" stroke="#1e3a8a" strokeWidth="5" />
            <rect x="176" y="90" width="86" height="20" rx="8" fill="#bfdbfe" stroke="#1e3a8a" strokeWidth="4" />
            <circle cx="348" cy="118" r="12" fill="#fef3c7" stroke="#1e3a8a" strokeWidth="4" />
            <line x1="534" y1="111" x2="548" y2="98" stroke="#64748b" strokeWidth="4" />
            <line x1="534" y1="111" x2="549" y2="123" stroke="#64748b" strokeWidth="4" />
            <line x1="534" y1="111" x2="552" y2="111" stroke="#64748b" strokeWidth="4" />
            <text x="318" y="92" fill="#1e3a8a" fontSize="16" fontWeight="700">
              洞口
            </text>
          </g>
        </svg>

      </div>
    </div>
  );
}

function AnimatedScene({
  level,
  isSequenceMode,
  sequenceStepIndex,
  sequenceTotalSteps
}: {
  level: Level;
  isSequenceMode: boolean;
  sequenceStepIndex: number;
  sequenceTotalSteps: number;
}) {
  if (level.animationType === "measure") {
    return (
      <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
        <p className="mb-2 text-center text-sm font-bold text-sky-700">測量尺正在對齊</p>
        <div className="relative h-4 rounded-full bg-white">
          <div className="absolute inset-y-0 left-0 w-full rounded-full bg-[repeating-linear-gradient(90deg,#bfdbfe_0px,#bfdbfe_12px,#ffffff_12px,#ffffff_24px)]" />
          <motion.div
            className="absolute -top-1 h-6 w-3 rounded bg-rose-400"
            animate={{ x: [0, 48, 92, 156, 204, 260] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </div>
      </div>
    );
  }

  if (level.animationType === "count") {
    return <CountScene prompt={level.prompt} />;
  }

  if (level.animationType === "sequence" && isSequenceMode) {
    return <SequenceScene stepIndex={sequenceStepIndex} totalSteps={sequenceTotalSteps} />;
  }

  if (level.animationType === "sequence") {
    return (
      <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
        <p className="text-center text-sm font-bold text-sky-700">先選第一步，再選第二步，最後選第三步</p>
      </div>
    );
  }

  if (level.animationType === "temperature") {
    return (
      <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
        <p className="mb-2 text-center text-sm font-bold text-sky-700">溫度計上升中</p>
        <div className="mx-auto flex w-16 flex-col items-center">
          <div className="relative h-16 w-5 rounded-full border-2 border-slate-400 bg-white">
            <motion.div
              className="absolute bottom-0 left-0 right-0 rounded-full bg-rose-400"
              animate={{ height: ["20%", "80%", "45%"] }}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          </div>
          <div className="h-4 w-4 rounded-full bg-rose-500" />
        </div>
      </div>
    );
  }

  if (level.animationType === "force") {
    return (
      <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
        <p className="mb-2 text-center text-sm font-bold text-sky-700">兩邊同時用力拉</p>
        <div className="relative mx-auto h-8 w-52 rounded-full bg-white">
          <motion.div
            className="absolute left-2 top-2 h-4 w-16 rounded-full bg-blue-300"
            animate={{ x: [0, 18, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
          <motion.div
            className="absolute right-2 top-2 h-4 w-16 rounded-full bg-rose-300"
            animate={{ x: [0, -18, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        </div>
      </div>
    );
  }

  if (level.animationType === "shape") {
    if (level.prompt.includes("飛機") && level.prompt.includes("糖果")) {
      return <AirplaneCandyScene />;
    }
    return (
      <div className="relative mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
        <svg viewBox="0 0 280 90" className="mx-auto h-20 w-full max-w-xs" aria-hidden>
          <rect x="56" y="35" width="150" height="28" rx="10" fill="#3b82f6" stroke="#1f2937" strokeWidth="3" />
          <rect x="165" y="20" width="40" height="20" rx="6" fill="#60a5fa" stroke="#1f2937" strokeWidth="3" />
          <circle cx="95" cy="68" r="13" fill="#111827" />
          <circle cx="95" cy="68" r="6" fill="#e5e7eb" />
          <circle cx="175" cy="68" r="13" fill="#111827" />
          <circle cx="175" cy="68" r="6" fill="#e5e7eb" />
          <line x1="234" y1="20" x2="176" y2="55" stroke="#ef4444" strokeWidth="4" strokeLinecap="round" />
          <polygon points="230,16 244,16 236,28" fill="#ef4444" />
        </svg>
        <p className="text-center text-sm font-bold text-sky-700">輪胎最像圓形</p>
      </div>
    );
  }

  if (level.animationType === "color") {
    return (
      <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
        <p className="mb-2 text-center text-sm font-bold text-sky-700">看看工程車變色</p>
        <motion.div
          className="mx-auto h-12 w-28 rounded-xl border-2 border-slate-700"
          animate={{ backgroundColor: ["#ef4444", "#3b82f6", "#22c55e", "#eab308"] }}
          transition={{ duration: 2.2, repeat: Infinity }}
        />
      </div>
    );
  }

  return (
    <div className="mt-4 rounded-2xl border-2 border-sky-200 bg-sky-50/90 p-3">
      <p className="text-center text-sm font-bold text-sky-700">觀察畫面，再選最適合的答案</p>
    </div>
  );
}

export function QuestionCard({
  level,
  isSequenceMode,
  sequenceStepIndex,
  sequenceTotalSteps
}: QuestionCardProps) {
  return (
    <motion.section
      key={level.id}
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden rounded-[1.75rem] border-4 border-white bg-white/90 p-6 shadow-toy"
    >
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-sky-200/60" />
      <div className="absolute -left-4 -bottom-6 h-16 w-16 rounded-full bg-yellow-200/60" />
      <p className="relative text-sm font-bold text-sky-700">{level.title}</p>
      <h2 className="relative mt-2 text-3xl font-extrabold text-navyText">{level.prompt}</h2>
      <AnimatedScene
        level={level}
        isSequenceMode={isSequenceMode}
        sequenceStepIndex={sequenceStepIndex}
        sequenceTotalSteps={sequenceTotalSteps}
      />
    </motion.section>
  );
}
