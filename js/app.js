const amountInput = document.getElementById('amount');
const yearsInput = document.getElementById('years');
const typeSelect = document.getElementById('type');
const totalResultDisplay = document.getElementById('totalResult');
const pureProfitDisplay = document.getElementById('pureProfit');

function calculateInvestment() {
  const principal = parseFloat(amountInput.value);
  const years = parseFloat(yearsInput.value);
  const rate = parseFloat(typeSelect.value);

  if (isNaN(principal) || isNaN(years) || principal < 0 || years < 0) {
    totalResultDisplay.innerText = "Wpisz poprawne dane";
    return;
  }

  // Wzór na procent składany: A = P(1 + r)^t
  const finalAmount = principal * Math.pow((1 + rate), years);
  const profit = finalAmount - principal;

  // Formatowanie waluty na PLN
  const formatter = new Intl.NumberFormat('pl-PL', {
    style: 'currency',
    currency: 'PLN',
  });

  totalResultDisplay.innerText = formatter.format(finalAmount);
  pureProfitDisplay.innerText = `Zysk: ${formatter.format(profit)}`;
}

// Nasłuchiwanie zmian w każdym polu
[amountInput, yearsInput, typeSelect].forEach(element => {
  element.addEventListener('input', calculateInvestment);
});

// Pierwsze obliczenie przy załadowaniu strony
calculateInvestment();
