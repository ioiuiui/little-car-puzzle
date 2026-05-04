import { useEffect } from "react";
import { motion } from "framer-motion";
import { gameConfig } from "../constants/gameConfig";
import { GameLayout } from "../components/layout/GameLayout";
import { AnswerOptions } from "../components/game/AnswerOptions";
import { CarMoveAnimation } from "../components/game/CarMoveAnimation";
import { FeedbackBubble } from "../components/game/FeedbackBubble";
import { QuestionCard } from "../components/game/QuestionCard";
import { AudioButton } from "../components/ui/AudioButton";
import { ProgressTrack } from "../components/ui/ProgressTrack";
import { StarBadge } from "../components/ui/StarBadge";
import { levels } from "../data/levels";
import { useGameProgress } from "../hooks/useGameProgress";

interface LevelPageProps {
  onComplete: (stars: number, totalStars: number) => void;
}

export function LevelPage({ onComplete }: LevelPageProps) {
  const {
    currentLevel,
    currentLevelIndex,
    stars,
    totalStars,
    feedback,
    selectedOptionId,
    isAnimating,
    canAnswer,
    isComplete,
    currentOptions,
    isSequenceMode,
    sequenceStepIndex,
    sequenceTotalSteps,
    submitAnswer
  } = useGameProgress();

  useEffect(() => {
    if (!isComplete) return;
    const timer = window.setTimeout(() => {
      onComplete(stars, totalStars);
    }, gameConfig.completionRedirect.autoRedirectMs);

    return () => window.clearTimeout(timer);
  }, [isComplete, onComplete, stars, totalStars]);

  if (!currentLevel) {
    return null;
  }

  return (
    <GameLayout>
      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4 rounded-[2rem] border-4 border-white bg-white/80 p-5 shadow-toy backdrop-blur-sm"
      >
        <div className="flex items-center justify-between gap-3">
          <StarBadge stars={stars} />
          <AudioButton onClick={() => window.alert(currentLevel.narratorHint)} />
        </div>

        <ProgressTrack current={currentLevelIndex + 1} total={levels.length} />

        <CarMoveAnimation
          stepIndex={Math.min(currentLevelIndex + (isAnimating ? 1 : 0), levels.length)}
          totalSteps={levels.length}
          isAnimating={isAnimating}
        />

        <QuestionCard
          level={currentLevel}
          isSequenceMode={isSequenceMode}
          sequenceStepIndex={sequenceStepIndex}
          sequenceTotalSteps={sequenceTotalSteps}
        />

        <AnswerOptions
          options={currentOptions}
          onSelect={(optionId) => {
            void submitAnswer(optionId);
          }}
          disabled={!canAnswer}
          selectedOptionId={selectedOptionId}
          prompt={currentLevel.prompt}
        />

        <FeedbackBubble
          feedback={feedback}
          hint={currentLevel.hint}
          isSequenceMode={isSequenceMode}
          sequenceStepIndex={sequenceStepIndex}
          sequenceTotalSteps={sequenceTotalSteps}
        />
      </motion.main>
    </GameLayout>
  );
}
