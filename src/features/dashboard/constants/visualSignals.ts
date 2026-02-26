/** Hours until ETA to consider item "at risk" */
export const THRESHOLD_AT_RISK_HOURS = 1;

/** Priority score below this is considered at risk */
export const SCORE_AT_RISK_THRESHOLD = 50;

/** Aging color thresholds (hours since creation) */
export const AGING_THRESHOLDS = {
  GREEN_HOURS: 2,
  AMBER_HOURS: 6,
} as const;
