const commonPasswords = [
  "123456", "password", "qwerty", "abc123", "111111"
];

function hasSequential(str) {
  const sequences = ["123", "abc", "qwerty"];
  return sequences.some(seq => str.toLowerCase().includes(seq));
}

function analyzePassword(password) {
  let score = 0;
  let feedback = [];

  // Length
  if (password.length >= 8) score += 1;
  else feedback.push("Use at least 8 characters");

  if (password.length >= 12) score += 2;

  // Uppercase
  if (/[A-Z]/.test(password)) score += 1;
  else feedback.push("Add uppercase letters");

  // Lowercase
  if (/[a-z]/.test(password)) score += 1;

  // Numbers
  if (/[0-9]/.test(password)) score += 1;
  else feedback.push("Add numbers");

  // Symbols
  if (/[^A-Za-z0-9]/.test(password)) score += 2;
  else feedback.push("Include special characters");

  // Repeated chars
  if (/(.)\1{2,}/.test(password)) {
    feedback.push("Avoid repeated characters");
  } else {
    score += 1;
  }

  // Sequential patterns
  if (hasSequential(password)) {
    feedback.push("Avoid sequences like 123 or abc");
  } else {
    score += 1;
  }

  // Common passwords
  if (commonPasswords.includes(password.toLowerCase())) {
    feedback.push("This is a very common password");
  } else {
    score += 2;
  }

  let strength = "Weak";
  if (score >= 8) strength = "Strong";
  else if (score >= 4) strength = "Medium";

  return { score, strength, feedback };
}

module.exports = analyzePassword;