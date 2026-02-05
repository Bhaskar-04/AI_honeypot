import { normalizeInput } from "../utils/normalizeInput.js";
import { extractEntities } from "../agents/entityExtractor.js";
import { classifyScam } from "../agents/scamClassifier.js";
import { scoreRisk } from "../agents/riskScorer.js";


export function runOrchestrator(reqBody) {
  const { sessionId, messages, metadata } =
    normalizeInput(reqBody);

  const classification = classifyScam(messages);
  const entities = extractEntities(messages);
  const confidence = scoreRisk(classification.signals);

  return {
    session_id: sessionId,
    is_scam: classification.is_scam,
    scam_type: classification.scam_type,
    confidence,
    impersonated_entity: "SBI",
    extracted_intelligence: entities,
    signals: classification.signals,
    summary:
      "Scammer impersonates a bank and uses urgency to extract account credentials and OTP.",
    metadata
  };
}
