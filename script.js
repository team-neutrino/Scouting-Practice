var cookies = 249;
var cookiesPerClick = 1;
var cookiesPerSec = 0;
var upgrade1 = 25;
var upgrade2 = 49;
var upgrade3 = 250;
var seconds;
var quotes = ["Not enough cookies", "Broke boy", "Get back to baking", "More cookies required", "Mas cookies"];

function updateCookies() {
    cookies += cookiesPerClick;
    document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
}

function input1() {
    if (cookies >= upgrade1) {
        cookies -= upgrade1;
        document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
        cookiesPerClick++;
        upgrade1 = Math.floor(upgrade1 * 1.25);
        document.getElementById("up1").textContent = "Cost: " + upgrade1;
    }
    pickQuote();
}

function input2() {
    if (cookies >= upgrade2) {
        cookies -= upgrade2;
        cookiesPerSec++;
        document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
        upgrade2 = Math.floor(upgrade2 * 1.25);
        document.getElementById("up2").textContent = "Cost: " + upgrade2;
        clearInterval(seconds);
        seconds = setInterval(() => {
            cookies++;
            document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
        }, 1000 / cookiesPerSec);
    }
    pickQuote();
}

function input3() {
    if (cookies >= upgrade3) {
        cookies -= upgrade3;
        document.getElementById("changeNumber").textContent = "Cookies: " + cookies;
        cookiesPerClick *= 2;
        upgrade3 = Math.floor(upgrade3 * 5);
        document.getElementById("up3").textContent = "Cost: " + upgrade3;
    }
    pickQuote();
}

function pickQuote() {
    var randomNumber = Math.floor(Math.random());
    document.getElementById("quote").textContent = quotes[randomNumber];
    console.log(randomNumber);
}