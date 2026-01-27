const countries = [
    { name: "India", currency: "INR", flag: "🇮🇳" },
    { name: "United States", currency: "USD", flag: "🇺🇸" },
    { name: "China", currency: "CNY", flag: "🇨🇳" },
    { name: "UAE", currency: "AED", flag: "🇦🇪" },
    { name: "Indonesia", currency: "IDR", flag: "🇮🇩" },
    { name: "Pakistan", currency: "PKR", flag: "🇵🇰" },
    { name: "Nigeria", currency: "NGN", flag: "🇳🇬" },
    { name: "Brazil", currency: "BRL", flag: "🇧🇷" },
    { name: "Bangladesh", currency: "BDT", flag: "🇧🇩" },
    { name: "Russia", currency: "RUB", flag: "🇷🇺" },
    { name: "Mexico", currency: "MXN", flag: "🇲🇽" },
    { name: "Japan", currency: "JPY", flag: "🇯🇵" },
    { name: "Ethiopia", currency: "ETB", flag: "🇪🇹" },
    { name: "Philippines", currency: "PHP", flag: "🇵🇭" },
    { name: "Egypt", currency: "EGP", flag: "🇪🇬" },
    { name: "Vietnam", currency: "VND", flag: "🇻🇳" },
    { name: "Germany", currency: "EUR", flag: "🇪🇺" }
];

// Static currency conversion rates (base: USD)
const currencyRates = {
    USD: 1,
    INR: 90.29,
    EUR: 0.92,
    CNY: 7.1,
    AED: 3.67,
    IDR: 15500,
    PKR: 278,
    NGN: 1600,
    BRL: 4.9,
    BDT: 110,
    RUB: 92,
    MXN: 17,
    JPY: 145,
    ETB: 56,
    PHP: 56,
    EGP: 31,
    VND: 24500
};

let listOfCountry_one = document.getElementById("country_one");
let listOfCountry_two = document.getElementById("country_two");
let rateone = document.getElementById("rateone");
let ratetwo = document.getElementById("ratetwo");
let ratelabel = document.getElementById("ratelabel");
let fromCurrencyLabel = document.getElementById("fromCurrencyLabel");
let toCurrencyLabel = document.getElementById("toCurrencyLabel");
let timestamp = document.getElementById("timestamp");

window.onload = function () {
    listOfCountry_one.value = "India";
    listOfCountry_two.value = "United States";

    rateone.value = 1;
    ratetwo.value = 0.0117;

    getLatestRates();
    calculaterate();
    updateTimestamp();
    updateCurrencyLabels();
};

countries.forEach(item => {
    listOfCountry_one.innerHTML +=
        `<option value="${item.name}">${item.flag} ${item.name} (${item.currency})</option>`;

    listOfCountry_two.innerHTML +=
        `<option value="${item.name}">${item.flag} ${item.name} (${item.currency})</option>`;
});

function getCurrencyByCountry(countryname) {
    const currency = countries.find(item => item.name === countryname);
    return currency ? currency.currency : null;
}

function getRateByCurrency(currency) {
    return currencyRates[currency];
}

function updateTimestamp() {
    const now = new Date();
    const options = { 
        day: '2-digit', 
        month: 'short', 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
    };
    const formatted = now.toLocaleString('en-US', options).replace(',', '');
    timestamp.innerHTML = `<i class="bi bi-clock"></i> ${formatted} UTC · Live rates`;
}

function updateCurrencyLabels() {
    const currencyOne = getCurrencyByCountry(listOfCountry_one.value);
    const currencyTwo = getCurrencyByCountry(listOfCountry_two.value);
    
    fromCurrencyLabel.textContent = currencyOne;
    toCurrencyLabel.textContent = currencyTwo;
}

async function getLatestRates() {
    let from = getCurrencyByCountry(listOfCountry_one.value);
    let to = getCurrencyByCountry(listOfCountry_two.value);

    try {
        const res = await fetch(
            `https://api.frankfurter.app/latest?from=${from}&to=${to}`
        );

        const data = await res.json();
        
        if (data.rates && data.rates[to]) {
            const rate = data.rates[to];
            ratelabel.textContent = rate.toFixed(4);
            
            currencyRates[from] = 1;
            currencyRates[to] = rate;
        }
        
        updateTimestamp();
    } catch (error) {
        console.log("Using fallback rates");
    }
}

function refreshRates() {
    const btn = document.querySelector('.refresh-btn');
    btn.classList.add('spinning');
    
    getLatestRates().then(() => {
        calculaterate('one');
        setTimeout(() => {
            btn.classList.remove('spinning');
        }, 1000);
    });
}

function calculaterate(value) {
    const currencyone = getCurrencyByCountry(listOfCountry_one.value);
    const currencytwo = getCurrencyByCountry(listOfCountry_two.value);

    const currencyoneRate = getRateByCurrency(currencyone);
    const currencytwoRate = getRateByCurrency(currencytwo);

    if (value === "one") {
        const amount_selected = rateone.value / currencyoneRate;
        const converted_amount = amount_selected * currencytwoRate;
        ratetwo.value = converted_amount.toFixed(4);
    }

    if (value === "two") {
        const amount_selected = ratetwo.value / currencytwoRate;
        const converted_amount = amount_selected * currencyoneRate;
        rateone.value = converted_amount.toFixed(4);
    }

    updateCurrencyLabels();
    getLatestRates();
}

function swapCurrencies() {
    const tempCountry = listOfCountry_one.value;
    listOfCountry_one.value = listOfCountry_two.value;
    listOfCountry_two.value = tempCountry;

    const tempValue = rateone.value;
    rateone.value = ratetwo.value;
    ratetwo.value = tempValue;

    updateCurrencyLabels();
    getLatestRates();
}

function selectPair(fromCountry, toCountry) {
    listOfCountry_one.value = fromCountry;
    listOfCountry_two.value = toCountry;
    
    rateone.value = 1;
    
    calculaterate('one');
    updateCurrencyLabels();
    getLatestRates();
}
