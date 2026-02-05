export function extractEntities(messages) {
  const textBlob = messages.map(m => m.text).join(" ");

  const bankAccounts =
    textBlob.match(/\b\d{9,18}\b/g) || [];

  const upiIds =
    textBlob.match(/\b[\w.-]+@[\w.-]+\b/g) || [];

  const phoneNumbers =
    textBlob.match(/\+?\d{1,3}[-\s]?\d{6,14}\b/g) || [];

  const requestedCredentials = [];

  if (/otp/i.test(textBlob)) requestedCredentials.push("OTP");
  if (/account number/i.test(textBlob)) requestedCredentials.push("account_number");

  return {
    bank_accounts: [...new Set(bankAccounts)],
    upi_ids: [...new Set(upiIds)],
    phone_numbers: [...new Set(phoneNumbers)],
    requested_credentials: requestedCredentials
  };
}
