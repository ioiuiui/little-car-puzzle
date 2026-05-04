export type PageView = "home" | "level" | "trophy";

export interface LevelOption {
  id: string;
  label: string;
  visual?: {
    kind: "color" | "shape" | "size" | "count" | "number";
    value: string;
  };
}

export interface Level {
  id: string;
  topic: "color" | "shape" | "size" | "count";
  animationType:
    | "measure"
    | "count"
    | "sequence"
    | "temperature"
    | "force"
    | "shape"
    | "color"
    | "story";
  title: string;
  prompt: string;
  hint: string;
  narratorHint: string;
  sequenceSteps?: string[];
  options: LevelOption[];
  correctOptionId: string;
}

export type FeedbackState = "idle" | "correct" | "wrong";
