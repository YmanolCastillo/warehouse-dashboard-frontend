import { THRESHOLD_AT_RISK_HOURS } from "../constants";

type ItemWithEta = { eta?: string };

export function isAtRisk(item: ItemWithEta): boolean {
  if (!item.eta) return false;
  const eta = new Date(item.eta);
  const threshold = new Date();
  threshold.setHours(threshold.getHours() + THRESHOLD_AT_RISK_HOURS);
  return eta < threshold;
}
