const rates = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.79,
    BRL: 5.00,
    JPY: 150.00
};

const symbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    BRL: 'R$',
    JPY: '¥'
};

function convert() {
    const amount = parseFloat(document.getElementById('amount').value) || 0;
    const from = document.getElementById('fromCurrency').value;
    const to = document.getElementById('toCurrency').value;
    
    const usdAmount = amount / rates[from];
    const result = usdAmount * rates[to];
    
    document.getElementById('result').textContent = 
        `${symbols[from]}${amount.toFixed(2)} = ${symbols[to]}${result.toFixed(2)}`;
}

document.getElementById('amount').addEventListener('input', convert);
document.getElementById('fromCurrency').addEventListener('change', convert);
document.getElementById('toCurrency').addEventListener('change', convert);

convert();