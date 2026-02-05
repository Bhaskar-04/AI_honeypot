export function classifyScam(messages) {
  const text = messages.map(m => m.text).join(" ").toLowerCase();

  const impersonation =
    /sbi|bank|account|security/i.test(text);

  const urgency =
    /urgent|final|immediately|last chance|locked|blocked/i.test(text);

  const credentialHarvest =
    /otp|account number|verify/i.test(text);

  const isScam = impersonation && urgency && credentialHarvest;

  return {
    is_scam: isScam,
    scam_type: isScam ? "banking_credential_fraud" : "unknown",
    signals: {
      urgency,
      authority_impersonation: impersonation,
      credential_harvesting: credentialHarvest
    }
  };
}
