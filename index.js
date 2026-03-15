document.addEventListener('DOMContentLoaded', () => {
// ── Elements ───────────────────────────────────────
const btnSeeEstimate = document.getElementById('seeEstimate');
const modal = document.getElementById('resultModal');
const closeBtn = document.getElementById('closeModal');

const inputs = {
income: document.getElementById('income'),
savings: document.getElementById('savings'),
propertyPrice: document.getElementById('propertyPrice'),
obligations: document.getElementById('obligations'),
// add location/timeframe if you want to display them
};

const outputs = {
status: document.getElementById('readinessStatus'),
saved: document.getElementById('savedAmount'),
needed: document.getElementById('depositNeeded'),
months: document.getElementById('monthsToSave'),
timeframeText: document.getElementById('timeframeDisplay'),
};

// ── Configuration ──────────────────────────────────
const RULES = {
typicalDepositPercent: 0.10,
minDepositPercent: 0.05,
incomeMultiple: 4.5,
monthlySaveRate: 0.20,
};

// ── Calculation logic ──────────────────────────────
function calculateAndShow() {
const income = Number(inputs.income.value) || 0;
const savings = Number(inputs.savings.value) || 0;
const targetPrice = Number(inputs.propertyPrice.value) || 0;
const obligations = Number(inputs.obligations.value) || 0;

if (targetPrice <= 0) {
outputs.status.textContent = "Please enter a target property price";
outputs.status.style.color = "#e74c3c";
outputs.saved.textContent = "£0";
outputs.needed.textContent = "£0";
outputs.months.textContent = "—";
return;
}

// Deposit needed
const depositNeeded = Math.max(
targetPrice * RULES.minDepositPercent,
targetPrice * RULES.typicalDepositPercent
);

outputs.saved.textContent = "£" + savings.toLocaleString();
outputs.needed.textContent = "£" + Math.round(depositNeeded).toLocaleString();

// Rough affordability
const monthlyTakeHome = (income * 0.70) / 12;
const maxMonthlyPayment = monthlyTakeHome - obligations;
const maxBorrow = maxMonthlyPayment * 12 * RULES.incomeMultiple;
const canAfford = (savings + maxBorrow) >= targetPrice;

// Status
if (savings >= depositNeeded && canAfford) {
outputs.status.textContent = "You're home-ready!";
outputs.status.style.color = "#27ae60";
} else if (savings >= depositNeeded) {
outputs.status.textContent = "Deposit ready – check affordability";
outputs.status.style.color = "#f39c12";
} else if (canAfford) {
outputs.status.textContent = "Likely affordable – save more deposit";
outputs.status.style.color = "#e67e22";
} else {
outputs.status.textContent = "Keep saving – progress needed";
outputs.status.style.color = "#e74c3c";
}

// Months to save
const remaining = Math.max(0, depositNeeded - savings);
if (remaining <= 0) {
outputs.months.textContent = "Deposit goal reached!";
} else {
const monthlySave = Math.max(100, monthlyTakeHome * RULES.monthlySaveRate);
const months = Math.ceil(remaining / monthlySave);
outputs.months.textContent = `${months} Month${months === 1 ? '' : 's'} to Save`;
}

// Show modal
modal.style.display = 'flex';
}

// ── Event listeners ────────────────────────────────
btnSeeEstimate.addEventListener('click', calculateAndShow);

closeBtn.addEventListener('click', () => {
modal.style.display = 'none';
});

// Click outside modal to close (common UX)
modal.addEventListener('click', (e) => {
if (e.target === modal) {
modal.style.display = 'none';
}
});

// Optional: close with Escape key
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape' && modal.style.display === 'flex') {
modal.style.display = 'flex';
}
});
});