console.log('js connected')
const countries = [
    { name: "India", currency: "INR" },
    { name: "United States", currency: "USD" },
    { name: "China", currency: "CNY" },
    { name: "UAE", currency: "AED" },
    { name: "Indonesia", currency: "IDR" },
    { name: "Pakistan", currency: "PKR" },
    { name: "Nigeria", currency: "NGN" },
    { name: "Brazil", currency: "BRL" },
    { name: "Bangladesh", currency: "BDT" },
    { name: "Russia", currency: "RUB" },
    { name: "Mexico", currency: "MXN" },
    { name: "Japan", currency: "JPY" },
    { name: "Ethiopia", currency: "ETB" },
    { name: "Philippines", currency: "PHP" },
    { name: "Egypt", currency: "EGP" },
    { name: "Vietnam", currency: "VND" },
    { name: "Germany", currency: "EUR" }
];
const currencyRates = {
    USD: 1,
    INR: 83,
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
countries.forEach(item => {
    listOfCountry_one.innerHTML += `<option value="${item.name}">${item.name}  (${item.currency})</option>`
    listOfCountry_two.innerHTML += `<option value="${item.name}">${item.name}  (${item.currency})</option>`

});
listOfCountry_two.value = "United States";

function getCurrencyByCountry(countryname) {
    const currency = countries.forEach(item => {

    }
}
function calculaterate() {
    console.log(listOfCountry_one.value); console.log("----------------------------------"); console.log(listOfCountry_two.value);


}
calculaterate();

