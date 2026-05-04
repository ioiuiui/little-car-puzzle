export const gameConfig = {
  starsPerLevel: 1,
  correctAnimationMs: 850,
  allowRetryAfterWrong: true,
  completionRedirect: {
    targetPage: "trophy",
    autoRedirectMs: 300
  }
} as const;
