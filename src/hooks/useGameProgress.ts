import { useMemo, useState } from "react";
import { gameConfig } from "../constants/gameConfig";
import { levels } from "../data/levels";
import type { FeedbackState, LevelOption } from "../types/game";
import { sleep } from "../utils/gameHelpers";

interface UseGameProgressResult {
  currentLevelIndex: number;
  currentLevel: (typeof levels)[number] | null;
  stars: number;
  totalStars: number;
  feedback: FeedbackState;
  selectedOptionId: string | null;
  isAnimating: boolean;
  canAnswer: boolean;
  isComplete: boolean;
  currentOptions: LevelOption[];
  isSequenceMode: boolean;
  sequenceStepIndex: number;
  sequenceTotalSteps: number;
  submitAnswer: (optionId: string) => Promise<void>;
  restartGame: () => void;
}

function getSequenceSteps(level: (typeof levels)[number] | null): string[] {
  if (!level || level.animationType !== "sequence") return [];
  if (level.sequenceSteps && level.sequenceSteps.length >= 3) return level.sequenceSteps;

  const split = level.prompt.split("：");
  if (split.length < 2) return [];
  const listPart = split.slice(1).join("：");
  const items = listPart
    .split(/[、，]/)
    .map((s) => s.replace(/[。！？\s]/g, ""))
    .filter(Boolean);
  if (items.length < 3) return [];

  const first = level.options.find((o) => o.id === level.correctOptionId)?.label ?? items[0];
  const ordered = [first, ...items.filter((i) => i !== first)];
  return ordered.slice(0, 3);
}

function toSequenceOptions(steps: string[]): LevelOption[] {
  return steps.map((label, index) => ({
    id: ["a", "b", "c"][index] ?? String.fromCharCode(97 + index),
    label
  }));
}

export function useGameProgress(): UseGameProgressResult {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>("idle");
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [sequenceStepIndex, setSequenceStepIndex] = useState(0);

  const currentLevel = levels[currentLevelIndex] ?? null;
  const sequenceSteps = useMemo(() => getSequenceSteps(currentLevel), [currentLevel]);
  const isSequenceMode = sequenceSteps.length >= 3;
  const currentOptions = useMemo(
    () => (isSequenceMode ? toSequenceOptions(sequenceSteps) : currentLevel?.options ?? []),
    [currentLevel?.options, isSequenceMode, sequenceSteps]
  );
  const totalStars = useMemo(() => levels.length * gameConfig.starsPerLevel, []);
  const canAnswer = !isAnimating && !isComplete;

  const submitAnswer = async (optionId: string) => {
    if (!currentLevel || !canAnswer) return;

    setSelectedOptionId(optionId);
    const selectedLabel = currentOptions.find((o) => o.id === optionId)?.label;
    if (!selectedLabel) return;

    if (isSequenceMode) {
      const expected = sequenceSteps[sequenceStepIndex];
      if (selectedLabel === expected) {
        if (sequenceStepIndex < sequenceSteps.length - 1) {
          setFeedback("correct");
          setIsAnimating(true);
          await sleep(520);
          setSequenceStepIndex((prev) => prev + 1);
          setFeedback("idle");
          setSelectedOptionId(null);
          setIsAnimating(false);
          return;
        }
        // Sequence mode final step solved, continue to level completion flow.
      } else {
        setFeedback("wrong");
        if (!gameConfig.allowRetryAfterWrong) {
          await sleep(650);
          setFeedback("idle");
          setSelectedOptionId(null);
        }
        return;
      }
    }

    const finalCorrectLabel =
      currentLevel.options.find((o) => o.id === currentLevel.correctOptionId)?.label ?? "";
    const isFinalCorrect =
      (isSequenceMode &&
        selectedLabel === sequenceSteps[sequenceStepIndex] &&
        sequenceStepIndex === sequenceSteps.length - 1) ||
      (!isSequenceMode && selectedLabel === finalCorrectLabel);

    if (isFinalCorrect) {
      setFeedback("correct");
      setIsAnimating(true);
      setStars((prev) => prev + gameConfig.starsPerLevel);

      await sleep(gameConfig.correctAnimationMs);

      const nextIndex = currentLevelIndex + 1;
      if (nextIndex >= levels.length) {
        setIsComplete(true);
      } else {
        setCurrentLevelIndex(nextIndex);
        setSequenceStepIndex(0);
      }

      setFeedback("idle");
      setSelectedOptionId(null);
      setIsAnimating(false);
      return;
    }

    setFeedback("wrong");
    if (!gameConfig.allowRetryAfterWrong) {
      await sleep(650);
      setFeedback("idle");
      setSelectedOptionId(null);
    }
  };

  const restartGame = () => {
    setCurrentLevelIndex(0);
    setStars(0);
    setFeedback("idle");
    setSelectedOptionId(null);
    setIsAnimating(false);
    setIsComplete(false);
    setSequenceStepIndex(0);
  };

  return {
    currentLevelIndex,
    currentLevel,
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
    sequenceTotalSteps: sequenceSteps.length,
    submitAnswer,
    restartGame
  };
}
