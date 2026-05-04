import { motion } from "framer-motion";
import type { FeedbackState } from "../../types/game";

interface FeedbackBubbleProps {
  feedback: FeedbackState;
  hint: string;
  isSequenceMode: boolean;
  sequenceStepIndex: number;
  sequenceTotalSteps: number;
}

export function FeedbackBubble({
  feedback,
  hint,
  isSequenceMode,
  sequenceStepIndex,
  sequenceTotalSteps
}: FeedbackBubbleProps) {
  if (feedback === "idle") {
    if (isSequenceMode) {
      return (
        <motion.p
          initial={{ opacity: 0.7 }}
          animate={{ opacity: 1 }}
          className="rounded-full bg-white/70 px-4 py-2 text-center text-lg font-bold text-navyText"
        >
          請選第 {Math.min(sequenceStepIndex + 1, sequenceTotalSteps)} 步
        </motion.p>
      );
    }
    return (
      <motion.p
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 1 }}
        className="rounded-full bg-white/70 px-4 py-2 text-center text-lg font-bold text-navyText"
      >
        選一個答案來幫助工程車。
      </motion.p>
    );
  }

  if (feedback === "correct") {
    return (
      <motion.p
        key="correct"
        initial={{ scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 180, damping: 12 }}
        className="rounded-full bg-emerald-200 px-4 py-2 text-center text-xl font-extrabold text-emerald-800"
      >
        {isSequenceMode && sequenceStepIndex < sequenceTotalSteps - 1
          ? "答對了，繼續下一步！"
          : "答對了！車車前進中！"}
      </motion.p>
    );
  }

  return (
    <motion.p
      key="wrong"
      initial={{ x: -8, opacity: 0.6 }}
      animate={{ x: [0, -5, 5, -3, 0], opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="rounded-full bg-rose-200 px-4 py-2 text-center text-lg font-bold text-rose-700"
    >
      再試一次看看。提示：{hint}
    </motion.p>
  );
}
