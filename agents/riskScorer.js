export function scoreRisk(signals) {
  let score = 0.5;

  if (signals.urgency) score += 0.2;
  if (signals.authority_impersonation) score += 0.2;
  if (signals.credential_harvesting) score += 0.1;

  return Math.min(score, 0.99);
}
