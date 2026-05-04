import { motion } from "framer-motion";

interface CarMoveAnimationProps {
  stepIndex: number;
  totalSteps: number;
  isAnimating: boolean;
}

function ProgressRacer() {
  return (
    <svg viewBox="0 0 220 120" width={98} height={58} aria-hidden>
      <rect x="44" y="50" width="122" height="36" rx="14" fill="#ef4444" stroke="#1f2937" strokeWidth="5" />
      <rect x="126" y="28" width="47" height="32" rx="10" fill="#ef4444" stroke="#1f2937" strokeWidth="5" />
      <rect x="133" y="34" width="31" height="15" rx="5" fill="#bfdbfe" stroke="#1f2937" strokeWidth="3" />
      <path d="M46 66 L94 66 L84 78 L46 78 Z" fill="#f59e0b" />
      <circle cx="80" cy="92" r="20" fill="#111827" />
      <circle cx="80" cy="92" r="10" fill="#f3f4f6" />
      <circle cx="151" cy="92" r="20" fill="#111827" />
      <circle cx="151" cy="92" r="10" fill="#f3f4f6" />
      <rect x="95" y="84" width="40" height="6" rx="3" fill="#1f2937" />
      <circle cx="55" cy="62" r="3" fill="#ffffff" />
    </svg>
  );
}

export function CarMoveAnimation({
  stepIndex,
  totalSteps,
  isAnimating
}: CarMoveAnimationProps) {
  const safeTotal = Math.max(totalSteps, 1);
  const laneWidth = 340;
  const x = (stepIndex / safeTotal) * laneWidth;

  return (
    <div className="rounded-[1.75rem] border-4 border-white bg-sky-100 p-4 shadow-toy">
      <p className="mb-2 text-lg font-bold text-navyText">工程車前進中</p>
      <div className="relative h-20 overflow-hidden rounded-full bg-white">
        <div className="absolute inset-y-0 left-0 w-full bg-[repeating-linear-gradient(90deg,#e2e8f0_0px,#e2e8f0_26px,#ffffff_26px,#ffffff_40px)] opacity-75" />
        <motion.div
          className="absolute left-2 top-2"
          animate={{ x, y: [0, -2, 0] }}
          transition={{
            x: { type: "spring", damping: 18, stiffness: isAnimating ? 120 : 170 },
            y: { duration: 0.45, repeat: Infinity }
          }}
        >
          <ProgressRacer />
        </motion.div>
        {isAnimating ? (
          <motion.div
            className="absolute left-1 top-7 h-4 w-4 rounded-full bg-amber-300/80 blur-[1px]"
            animate={{ x: [0, 18, 0], opacity: [0.8, 0.1, 0.8] }}
            transition={{ duration: 0.6, repeat: Infinity }}
            aria-hidden
          />
        ) : null}
      </div>
    </div>
  );
}
