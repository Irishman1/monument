const VALID_PREFIXES = ["39", "50", "63", "66", "67", "68", "70", "71", "72", "73", "75", "77", "89", "91", "92", "93", "94", "95", "96", "97", "98", "99"];

export function normalizePhone(input: string) {
  return input.replace(/\D/g, "");
}

export function isValidUaPhone(input: string) {
  let digits = normalizePhone(input);
  if (digits.startsWith("380")) digits = digits.slice(3);
  else if (digits.startsWith("0")) digits = digits.slice(1);
  else return false;

  if (digits.length !== 9) return false;
  return VALID_PREFIXES.includes(digits.slice(0, 2));
}

export function formatPhoneForStorage(input: string) {
  let digits = normalizePhone(input);
  if (digits.startsWith("380")) return `+${digits}`;
  if (digits.startsWith("0")) return `+38${digits}`;
  return `+38${digits}`;
}
