// Basic client-side password strength analyzer (no data leaves the browser)

const passwordForm = document.getElementById("password-form");
const passwordInput = document.getElementById("password-input");
const toggleBtn = document.getElementById("toggle-visibility");
const clearBtn = document.getElementById("clear-btn");
const charCountEl = document.getElementById("char-count");
const strengthBadge = document.getElementById("strength-badge");
const meterFill = document.getElementById("meter-fill");
const estimateEl = document.getElementById("crack-estimate");
const feedbackList = document.getElementById("feedback-list");
const checklistItems = document.querySelectorAll("#checklist .check-item");
const exampleButtons = document.querySelectorAll("[data-example]");

const COMMON_WEAK_PATTERNS = [
  "password",
  "123456",
  "qwerty",
  "admin",
  "welcome",
  "letmein",
  "abc123",
  "iloveyou",
];

function evaluatePassword(password) {
  const checks = {
    length: password.length >= 12,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    symbol: /[^A-Za-z0-9]/.test(password),
  };

  if (!password) {
    return {
      level: "empty",
      label: "Waiting for input",
      estimate: "Start typing to see your strength breakdown and improvement tips.",
      checks,
      tips: ["Type a password or click a sample below to see common pitfalls."],
    };
  }

  // Count how many basic criteria are met (0 to 5)
  let score = 0;
  if (password.length >= 8) score += 1;
  if (password.length >= 12) score += 1;
  if (checks.lower && checks.upper) score += 1;
  if (checks.number) score += 1;
  if (checks.symbol) score += 1;

  // Check for common weak patterns or repeated characters
  const tips = [];
  const lowerPwd = password.toLowerCase();
  const hasCommonWord = COMMON_WEAK_PATTERNS.some((word) => lowerPwd.includes(word));
  const hasRepeats = /(.)\1{2,}/.test(password);

  if (password.length < 8) {
    tips.push("Too short: use at least 8 characters (12+ is strongly recommended).");
  } else if (password.length < 12) {
    tips.push("Increase length to 12+ characters to resist brute-force guessing.");
  }

  if (!checks.upper || !checks.lower) {
    tips.push("Mix both uppercase and lowercase letters.");
  }
  if (!checks.number) {
    tips.push("Add at least one number.");
  }
  if (!checks.symbol) {
    tips.push("Add a special symbol such as !, @, #, or -.");
  }

  if (hasCommonWord) {
    score = Math.min(score, 2);
    tips.unshift("Warning: Contains a common predictable word or sequence.");
  }
  if (hasRepeats) {
    score = Math.max(1, score - 1);
    tips.unshift("Warning: Avoid repeating the same character 3+ times in a row.");
  }

  // Map score to clear human-readable rating
  let level = "weak";
  let label = "Weak";
  let estimate = "Could be guessed quickly by automated tools.";

  if (score >= 5 && !hasCommonWord) {
    level = "strong";
    label = "Strong";
    estimate = "High resistance against common dictionary and brute-force attacks.";
  } else if (score === 4) {
    level = "good";
    label = "Good";
    estimate = "Solid baseline; adding a little more length makes it even safer.";
  } else if (score === 3) {
    level = "fair";
    label = "Fair";
    estimate = "Moderate strength, but still vulnerable if based on common words.";
  }

  if (tips.length === 0) {
    tips.push("Great job! Keep this password unique to one account.");
  }

  return { level, label, estimate, checks, tips };
}

function updateUI() {
  const password = passwordInput.value;
  const result = evaluatePassword(password);

  // Character counter
  charCountEl.textContent = `${password.length} ${password.length === 1 ? "character" : "characters"}`;

  // Strength badge & bar
  strengthBadge.textContent = result.label;
  strengthBadge.className = `strength-badge level-${result.level}`;
  meterFill.className = `meter-fill level-${result.level}`;
  estimateEl.textContent = result.estimate;

  // Checklist items
  checklistItems.forEach((item) => {
    const key = item.dataset.check;
    const met = Boolean(result.checks[key]);
    item.classList.toggle("is-met", met);
    item.querySelector(".check-icon").textContent = met ? "✓" : "○";
  });

  // Awareness feedback list (using textContent to avoid XSS)
  feedbackList.innerHTML = "";
  result.tips.forEach((tip) => {
    const li = document.createElement("li");
    li.textContent = tip;
    feedbackList.appendChild(li);
  });
}

// Prevent accidental form reload on Enter
passwordForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

// Live update while typing or pasting
passwordInput.addEventListener("input", updateUI);

// Show / Hide password toggle
toggleBtn.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  toggleBtn.textContent = isHidden ? "Hide" : "Show";
  toggleBtn.setAttribute("aria-pressed", String(isHidden));
  toggleBtn.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

// Clear button
clearBtn.addEventListener("click", () => {
  passwordInput.value = "";
  updateUI();
  passwordInput.focus();
});

// Quick preset examples for demoing
exampleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    passwordInput.value = btn.dataset.example;
    updateUI();
  });
});

// Initial render
updateUI();
