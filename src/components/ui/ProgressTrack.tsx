import { motion } from "framer-motion";

interface ProgressTrackProps {
  current: number;
  total: number;
}

export function ProgressTrack({ current, total }: ProgressTrackProps) {
  const safeTotal = Math.max(total, 1);
  const percent = Math.min(100, Math.round((current / safeTotal) * 100));

  return (
    <div className="w-full" aria-label="關卡進度">
      <p className="mb-2 text-lg font-bold text-navyText">進度 {current}/{total}</p>
      <div className="h-6 w-full overflow-hidden rounded-full border-2 border-white bg-sky-100">
        <motion.div
          className="h-full rounded-full bg-[linear-gradient(90deg,#4ade80_0%,#22c55e_55%,#16a34a_100%)]"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 18 }}
        >
          <div className="h-full w-full bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.35)_0px,rgba(255,255,255,0.35)_10px,rgba(255,255,255,0)_10px,rgba(255,255,255,0)_20px)]" />
        </motion.div>
      </div>
    </div>
  );
}
