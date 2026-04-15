const commonPasswords = require('./dictionary');

function analyzePassword(password) {
  if (!password || password.length === 0) {
    return {
      score: 0,
      strengthLabel: "Unknown",
      entropy: 0,
      vulnerabilities: ["Password is empty"],
      suggestions: ["Enter a password"],
      details: { length: 0, hasUpper: false, hasLower: false, hasNumber: false, hasSymbol: false }
    };
  }

  const length = password.length;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  
  const details = { length, hasUpper, hasLower, hasNumber, hasSymbol };
  
  let charsetSize = 0;
  if (hasLower) charsetSize += 26;
  if (hasUpper) charsetSize += 26;
  if (hasNumber) charsetSize += 10;
  if (hasSymbol) charsetSize += 32;

  // 1. Entropy Calculation
  let entropy = 0;
  if (charsetSize > 0) {
    entropy = Math.round(length * Math.log2(charsetSize));
  }

  // 2. Scoring Algorithm
  let score = 0;
  // Base score
  let scoreBase = length * 3; 
  score += scoreBase;

  // Bonuses
  let bonuses = 0;
  if (hasUpper) bonuses += 5;
  if (hasLower) bonuses += 5;
  if (hasNumber) bonuses += 10;
  if (hasSymbol) bonuses += 15;
  
  let diversityCount = 0;
  if (hasUpper) diversityCount++;
  if (hasLower) diversityCount++;
  if (hasNumber) diversityCount++;
  if (hasSymbol) diversityCount++;

  if (diversityCount >= 3 && length >= 8) {
    bonuses += 15; // Diversity bonus
  }

  score += bonuses;

  // 3. Vulnerability Detection & Penalties
  let penalties = 0;
  const vulnerabilities = [];
  const suggestions = [];

  // Length check
  if (length < 8) {
    vulnerabilities.push("Password is too short");
    suggestions.push("Increase password length to at least 8 characters");
    penalties += 20;
  } else if (length < 12) {
      vulnerabilities.push("Password length could be improved");
      suggestions.push("Aim for 12 or more characters for better security");
  }

  // Character diversity analysis
  if (!hasUpper && !hasLower) {
    vulnerabilities.push("Missing alphabet characters");
    suggestions.push("Add alphabetic characters (a-z, A-Z)");
    penalties += 15;
  } else if (!hasUpper) {
    vulnerabilities.push("Missing uppercase letters");
    suggestions.push("Add at least one uppercase letter (A-Z)");
    penalties += 10;
  } else if (!hasLower) {
    vulnerabilities.push("Missing lowercase letters");
    suggestions.push("Add at least one lowercase letter (a-z)");
    penalties += 10;
  }

  if (!hasNumber) {
    vulnerabilities.push("Missing numbers");
    suggestions.push("Add at least one number (0-9)");
    penalties += 10;
  }
  
  if (!hasSymbol) {
    vulnerabilities.push("Missing special characters");
    suggestions.push("Add at least one special character (e.g. !@#$%)");
    penalties += 10;
  }

  // Pattern matching
  const lowercasePassword = password.toLowerCase();
  if (/(123|234|345|456|567|678|789|890|098|987|876|765|654|543|432|321)/.test(password)) {
    vulnerabilities.push("Contains sequential numbers");
    suggestions.push("Avoid consecutive numbers like 123 or 321");
    penalties += 15;
  }
  
  if (/(qwerty|qazwsx|asdfgh|zxcvbn)/.test(lowercasePassword)) {
    vulnerabilities.push("Contains common keyboard pattern");
    suggestions.push("Avoid standard keyboard sequences (e.g., qwerty)");
    penalties += 15;
  }
  
  if (/(abc|bcd|cde|def|efg|fgh|ghi|hij|ijk|jkl|klm|lmn|mno|nop|opq|pqr|qrs|rst|stu|tuv|uvw|vwx|wxy|xyz)/.test(lowercasePassword)) {
    vulnerabilities.push("Contains sequential letters");
    suggestions.push("Avoid alphabetical sequences like abc or xyz");
    penalties += 15;
  }

  // Dictionary check
  if (commonPasswords.has(lowercasePassword)) {
    vulnerabilities.push("Found in common password dictionary");
    suggestions.push("Stop using commonly known passwords immediately");
    penalties += 40;
  }

  score -= penalties;

  // Final 0-100 score
  score = Math.max(0, Math.min(100, score));

  let strengthLabel = "Weak";
  if (score >= 80) strengthLabel = "Strong";
  else if (score >= 50) strengthLabel = "Moderate";
  
  if (vulnerabilities.length === 0) {
    suggestions.push("Great password! Keep it unique for each site.");
  }

  return {
    score,
    strengthLabel,
    entropy,
    vulnerabilities,
    suggestions,
    details
  };
}

module.exports = { analyzePassword };
